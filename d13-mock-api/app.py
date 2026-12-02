"""D13 – Denla Admissions mock app (FastAPI + SQLite + Jinja2)."""

from __future__ import annotations

import asyncio
import os
import time
from datetime import datetime
from pathlib import Path
from typing import Annotated, Any, Optional
from zoneinfo import ZoneInfo

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Form, Header, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel, BeforeValidator, ConfigDict

from db import (
    canonicalize_district,
    canonicalize_surname,
    connect,
    next_id,
    normalize_email,
    normalize_mobile,
    row_to_dict,
    seed,
)

BANGKOK = ZoneInfo("Asia/Bangkok")
ROOT = Path(__file__).resolve().parent
load_dotenv(ROOT / ".env")
D13_API_KEY = os.getenv("D13_API_KEY", "dbs-demo-key-2026")

app = FastAPI(title="D13 – Denla Admissions (Mock)", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount("/static", StaticFiles(directory=str(ROOT / "static")), name="static")
templates = Jinja2Templates(directory=str(ROOT / "templates"))

_db = connect()
seed(_db)

# Sync handlers run in a threadpool on one shared connection; next_id + INSERT
# is not atomic, so parallel tool calls would otherwise mint duplicate ids.
_write_lock = asyncio.Lock()


@app.middleware("http")
async def serialize_writes(request: Request, call_next):
    if request.method in ("GET", "HEAD", "OPTIONS"):
        return await call_next(request)
    async with _write_lock:
        return await call_next(request)


def bangkok_now_str() -> str:
    return datetime.now(BANGKOK).strftime("%Y-%m-%d %H:%M:%S%z")


def bangkok_iso() -> str:
    return datetime.now(BANGKOK).isoformat(timespec="seconds")


def require_api_key(x_api_key: Optional[str] = Header(default=None, alias="X-API-Key")) -> None:
    if x_api_key != D13_API_KEY:
        raise HTTPException(status_code=401, detail={"error": "unauthorized", "field": "X-API-Key"})


def log_api(
    method: str,
    path: str,
    status: int,
    ms: int,
    created_by: Optional[str] = None,
) -> None:
    _db.execute(
        """
        INSERT INTO api_log (method, path, status, ms, created_by, created_at)
        VALUES (?,?,?,?,?,?)
        """,
        (method, path, status, ms, created_by, bangkok_now_str()),
    )
    _db.commit()


@app.middleware("http")
async def api_logging_middleware(request: Request, call_next):
    if not request.url.path.startswith("/api/"):
        return await call_next(request)
    start = time.perf_counter()
    response = await call_next(request)
    ms = int((time.perf_counter() - start) * 1000)
    created_by = request.headers.get("X-Created-By")
    # Avoid logging noise from admin reset UI form posts double-count — still log API
    try:
        log_api(request.method, request.url.path, response.status_code, ms, created_by)
    except Exception:
        pass
    return response


def lead_public(row: dict[str, Any], *, include_nested: bool = False) -> dict[str, Any]:
    out = {
        "lead_id": row["lead_id"],
        "created_at": row.get("created_at"),
        "created_by": row.get("created_by"),
        "campus": row.get("campus"),
        "source": row.get("source"),
        "source_event_id": row.get("source_event_id"),
        "parent_name": row.get("parent_name"),
        "parent_name_en": row.get("parent_name_en"),
        "mobile_no": row.get("mobile_no"),
        "email": row.get("email") or "",
        "line_id": row.get("line_id") or "",
        "nationality": row.get("nationality"),
        "child_name": row.get("child_name"),
        "child_dob": row.get("child_dob"),
        "programme": row.get("programme"),
        "year_group": row.get("year_group"),
        "preferred_start": row.get("preferred_start"),
        "district": row.get("district"),
        "province": row.get("province"),
        "budget_per_year_thb": row.get("budget_per_year_thb"),
        "needs_school_bus": row.get("needs_school_bus"),
        "existing_family": row.get("existing_family"),
        "status": row.get("status"),
        "notes": row.get("notes") or "",
        "score": row.get("score"),
        "grade": row.get("grade"),
        "score_breakdown": row.get("score_breakdown"),
        "household_id": row.get("household_id"),
        "duplicate_of": row.get("duplicate_of"),
        "flags": row.get("flags"),
        "recommended_offers": row.get("recommended_offers"),
        "next_action": row.get("next_action"),
        "assigned_to": row.get("assigned_to"),
        "updated_at": row.get("updated_at"),
    }
    if include_nested:
        acts = _db.execute(
            "SELECT activity_id, activity_at, activity_type, by_user AS by, outcome, note "
            "FROM activities WHERE lead_id = ? ORDER BY activity_at",
            (row["lead_id"],),
        ).fetchall()
        regs = _db.execute(
            "SELECT registration_id, event_id, attendees, registered_via, registered_at, "
            "attendance, checked_in_at FROM event_registrations WHERE lead_id = ?",
            (row["lead_id"],),
        ).fetchall()
        out["activities"] = [row_to_dict(a) for a in acts]
        out["registrations"] = [row_to_dict(r) for r in regs]
    return out


def find_duplicates(
    mobile_no: Optional[str],
    email: Optional[str],
    parent_name: Optional[str],
    district: Optional[str],
) -> list[dict[str, Any]]:
    mobile_norm = normalize_mobile(mobile_no)
    email_norm = normalize_email(email)
    surname = canonicalize_surname(parent_name)
    district_norm = canonicalize_district(district)
    matches: list[dict[str, Any]] = []

    leads = [row_to_dict(r) for r in _db.execute("SELECT * FROM leads").fetchall()]
    for lead in leads:
        reasons: list[str] = []
        match_type = None
        confidence = 0.0

        lead_mobile = lead.get("mobile_norm") or normalize_mobile(lead.get("mobile_no"))
        lead_email = normalize_email(lead.get("email"))

        if mobile_norm and lead_mobile and mobile_norm == lead_mobile:
            reasons.append(f"mobile_norm={mobile_norm}")
            match_type = "DUPLICATE"
            confidence = max(confidence, 0.98)
        if email_norm and lead_email and email_norm == lead_email:
            reasons.append("email")
            match_type = "DUPLICATE"
            confidence = max(confidence, 0.95)

        # Compare against both Thai and EN parent names with surname aliases
        # (e.g. ธนากร ↔ Thanakorn) and district aliases (บางกรวย ↔ Bang Kruai).
        lead_surnames = {
            s
            for s in (
                canonicalize_surname(lead.get("parent_name")),
                canonicalize_surname(lead.get("parent_name_en")),
            )
            if s
        }
        lead_district = canonicalize_district(lead.get("district"))
        if (
            match_type is None
            and surname
            and surname in lead_surnames
            and district_norm
            and lead_district
            and district_norm == lead_district
        ):
            reasons.append("surname+district")
            match_type = "SAME_FAMILY"
            confidence = 0.8

        if match_type:
            matches.append(
                {
                    "lead_id": lead["lead_id"],
                    "parent_name": lead.get("parent_name"),
                    "match_type": match_type,
                    "match_reason": reasons,
                    "confidence": confidence,
                }
            )
    matches.sort(key=lambda m: m["confidence"], reverse=True)
    return matches


# --- Pydantic models ---


def _blank_to_none(value: Any) -> Any:
    """Artemis HTTP tools often send omitted optionals as \"\"."""
    if value is None:
        return None
    if isinstance(value, str) and value.strip() == "":
        return None
    return value


def _optional_int(value: Any) -> Any:
    value = _blank_to_none(value)
    if value is None:
        return None
    if isinstance(value, bool):
        raise ValueError("boolean is not an int")
    if isinstance(value, int):
        return value
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, str):
        return int(value.strip())
    return value


OptionalInt = Annotated[Optional[int], BeforeValidator(_optional_int)]
OptionalStr = Annotated[Optional[str], BeforeValidator(_blank_to_none)]


class LeadCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")

    parent_name: str
    mobile_no: str
    child_name: str
    programme: str
    year_group: OptionalStr = None
    preferred_start: OptionalStr = None
    district: OptionalStr = None
    province: OptionalStr = None
    email: OptionalStr = None
    child_dob: OptionalStr = None
    budget_per_year_thb: OptionalInt = None
    needs_school_bus: OptionalStr = None
    source: str = "Open House booth"
    source_event_id: OptionalStr = None
    notes: OptionalStr = None
    created_by: str = "ai:lead_intake"
    campus: str = "RAMA5"
    parent_name_en: OptionalStr = None
    line_id: OptionalStr = None
    nationality: OptionalStr = None
    existing_family: OptionalStr = "N"


class LeadUpdate(BaseModel):
    model_config = ConfigDict(extra="ignore")

    status: OptionalStr = None
    score: OptionalInt = None
    grade: OptionalStr = None
    score_breakdown: OptionalStr = None
    household_id: OptionalStr = None
    duplicate_of: OptionalStr = None
    flags: OptionalStr = None
    recommended_offers: OptionalStr = None
    next_action: OptionalStr = None
    assigned_to: OptionalStr = None
    notes: OptionalStr = None
    year_group: OptionalStr = None
    preferred_start: OptionalStr = None
    budget_per_year_thb: OptionalInt = None
    needs_school_bus: OptionalStr = None
    existing_family: OptionalStr = None


class DuplicateSearch(BaseModel):
    mobile_no: Optional[str] = None
    email: Optional[str] = None
    parent_name: Optional[str] = None
    district: Optional[str] = None


class ActivityCreate(BaseModel):
    activity_type: str
    by: Optional[str] = "ai"
    outcome: Optional[str] = None
    note: Optional[str] = None
    activity_at: Optional[str] = None


class RegistrationCreate(BaseModel):
    lead_id: str
    attendees: int = 1
    registered_via: str = "ai:parent_chat"
    parent_name: Optional[str] = None


class RegistrationUpdate(BaseModel):
    attendance: OptionalStr = None
    checked_in_at: OptionalStr = None
    attendees: OptionalInt = None


class TaskCreate(BaseModel):
    lead_id: Optional[str] = None
    title: str
    assignee: str = "kruja"
    due_at: Optional[str] = None
    priority: str = "Normal"
    created_by: str = "ai"
    status: str = "Open"


# --- API routes ---


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/leads", dependencies=[Depends(require_api_key)])
def list_leads(
    q: Optional[str] = None,
    mobile: Optional[str] = None,
    email: Optional[str] = None,
    programme: Optional[str] = None,
    status: Optional[str] = None,
    grade: Optional[str] = None,
) -> dict[str, Any]:
    rows = [row_to_dict(r) for r in _db.execute("SELECT * FROM leads ORDER BY lead_id").fetchall()]
    items = []
    mobile_norm = normalize_mobile(mobile) if mobile else None
    email_norm = normalize_email(email) if email else None
    q_norm = (q or "").strip().lower()

    for row in rows:
        if programme and row.get("programme") != programme:
            continue
        if status and row.get("status") != status:
            continue
        if grade and row.get("grade") != grade:
            continue
        if mobile_norm and normalize_mobile(row.get("mobile_no")) != mobile_norm:
            continue
        if email_norm and normalize_email(row.get("email")) != email_norm:
            continue
        if q_norm:
            hay = " ".join(
                str(row.get(k) or "")
                for k in ("parent_name", "parent_name_en", "child_name", "lead_id", "mobile_no", "email")
            ).lower()
            if q_norm not in hay:
                continue
        items.append(lead_public(row))
    return {"items": items, "count": len(items)}


@app.get("/api/leads/{lead_id}", dependencies=[Depends(require_api_key)])
def get_lead(lead_id: str) -> dict[str, Any]:
    row = row_to_dict(_db.execute("SELECT * FROM leads WHERE lead_id = ?", (lead_id,)).fetchone())
    if not row:
        raise HTTPException(status_code=404, detail={"error": "not_found", "field": "lead_id"})
    return lead_public(row, include_nested=True)


@app.post("/api/leads", status_code=201, dependencies=[Depends(require_api_key)])
def create_lead(body: LeadCreate) -> dict[str, Any]:
    mobile_norm = normalize_mobile(body.mobile_no)
    existing = _db.execute(
        "SELECT lead_id FROM leads WHERE mobile_norm = ? AND mobile_norm != ''",
        (mobile_norm,),
    ).fetchone()
    if existing:
        raise HTTPException(
            status_code=409,
            detail={
                "error": "duplicate",
                "field": "mobile_no",
                "existing_lead_id": existing["lead_id"],
            },
        )

    lead_id = next_id(_db, "leads", "lead_id", "D13-L-", 5)
    created_at = bangkok_iso()
    _db.execute(
        """
        INSERT INTO leads (
            lead_id, created_at, created_by, campus, source, source_event_id,
            parent_name, parent_name_en, mobile_no, mobile_norm, email, line_id,
            nationality, child_name, child_dob, programme, year_group,
            preferred_start, district, province, budget_per_year_thb,
            needs_school_bus, existing_family, status, notes, updated_at
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        """,
        (
            lead_id,
            created_at,
            body.created_by,
            body.campus,
            body.source,
            body.source_event_id,
            body.parent_name,
            body.parent_name_en or body.parent_name,
            body.mobile_no,
            mobile_norm,
            body.email,
            body.line_id,
            body.nationality,
            body.child_name,
            body.child_dob,
            body.programme,
            body.year_group,
            body.preferred_start,
            body.district,
            body.province,
            body.budget_per_year_thb,
            body.needs_school_bus,
            body.existing_family or "N",
            "New",
            body.notes,
            created_at,
        ),
    )
    _db.commit()
    possible = find_duplicates(body.mobile_no, body.email, body.parent_name, body.district)
    possible = [m for m in possible if m["lead_id"] != lead_id]
    return {
        "lead_id": lead_id,
        "status": "New",
        "created_at": created_at,
        "possible_duplicates": possible,
    }


@app.patch("/api/leads/{lead_id}", dependencies=[Depends(require_api_key)])
def update_lead(lead_id: str, body: LeadUpdate) -> dict[str, Any]:
    row = row_to_dict(_db.execute("SELECT * FROM leads WHERE lead_id = ?", (lead_id,)).fetchone())
    if not row:
        raise HTTPException(status_code=404, detail={"error": "not_found", "field": "lead_id"})

    # Artemis HTTP tools often render omitted optionals as "" / null in a fixed JSON
    # body. Treat those as "not provided" so partial score/grade patches do not wipe fields.
    data = {
        key: value
        for key, value in body.model_dump(exclude_unset=True).items()
        if value is not None and value != ""
    }
    if not data:
        return lead_public(row)

    data["updated_at"] = bangkok_iso()
    cols = []
    vals: list[Any] = []
    for key, value in data.items():
        cols.append(f"{key} = ?")
        vals.append(value)
    vals.append(lead_id)
    _db.execute(f"UPDATE leads SET {', '.join(cols)} WHERE lead_id = ?", vals)
    _db.commit()
    updated = row_to_dict(_db.execute("SELECT * FROM leads WHERE lead_id = ?", (lead_id,)).fetchone())
    return lead_public(updated)  # type: ignore[arg-type]


@app.post("/api/leads/duplicates/search", dependencies=[Depends(require_api_key)])
def duplicates_search(body: DuplicateSearch) -> dict[str, Any]:
    return {
        "matches": find_duplicates(body.mobile_no, body.email, body.parent_name, body.district)
    }


@app.get("/api/leads/{lead_id}/activities", dependencies=[Depends(require_api_key)])
def list_activities(lead_id: str) -> dict[str, Any]:
    if not _db.execute("SELECT 1 FROM leads WHERE lead_id = ?", (lead_id,)).fetchone():
        raise HTTPException(status_code=404, detail={"error": "not_found", "field": "lead_id"})
    rows = _db.execute(
        "SELECT activity_id, activity_at, activity_type, by_user AS by, outcome, note "
        "FROM activities WHERE lead_id = ? ORDER BY activity_at",
        (lead_id,),
    ).fetchall()
    return {"items": [row_to_dict(r) for r in rows]}


@app.post("/api/leads/{lead_id}/activities", status_code=201, dependencies=[Depends(require_api_key)])
def add_activity(lead_id: str, body: ActivityCreate) -> dict[str, Any]:
    if not _db.execute("SELECT 1 FROM leads WHERE lead_id = ?", (lead_id,)).fetchone():
        raise HTTPException(status_code=404, detail={"error": "not_found", "field": "lead_id"})
    activity_id = next_id(_db, "activities", "activity_id", "ACT-", 4)
    activity_at = body.activity_at or bangkok_now_str()[:16]
    _db.execute(
        """
        INSERT INTO activities (activity_id, lead_id, activity_at, activity_type, by_user, outcome, note)
        VALUES (?,?,?,?,?,?,?)
        """,
        (activity_id, lead_id, activity_at, body.activity_type, body.by, body.outcome, body.note),
    )
    _db.commit()
    return {
        "activity_id": activity_id,
        "lead_id": lead_id,
        "activity_at": activity_at,
        "activity_type": body.activity_type,
        "by": body.by,
        "outcome": body.outcome,
        "note": body.note,
    }


@app.get("/api/events", dependencies=[Depends(require_api_key)])
def list_events(
    type: Optional[str] = Query(default=None, alias="type"),
    programme: Optional[str] = None,
    status: Optional[str] = None,
) -> dict[str, Any]:
    rows = [row_to_dict(r) for r in _db.execute("SELECT * FROM events ORDER BY event_date").fetchall()]
    items = []
    for row in rows:
        if type and row.get("event_type") != type:
            continue
        if programme and row.get("programme") not in (programme, "ALL"):
            continue
        if status and row.get("status") != status:
            continue
        capacity = row.get("capacity") or 0
        registered = row.get("registered") or 0
        item = dict(row)
        item["seats_left"] = max(capacity - registered, 0) if capacity else None
        items.append(item)
    return {"items": items, "count": len(items)}


@app.post(
    "/api/events/{event_id}/registrations",
    status_code=201,
    dependencies=[Depends(require_api_key)],
)
def register_event(event_id: str, body: RegistrationCreate) -> dict[str, Any]:
    event = row_to_dict(_db.execute("SELECT * FROM events WHERE event_id = ?", (event_id,)).fetchone())
    if not event:
        raise HTTPException(status_code=404, detail={"error": "not_found", "field": "event_id"})
    lead = row_to_dict(_db.execute("SELECT * FROM leads WHERE lead_id = ?", (body.lead_id,)).fetchone())
    if not lead:
        raise HTTPException(status_code=404, detail={"error": "not_found", "field": "lead_id"})

    capacity = event.get("capacity") or 0
    registered = event.get("registered") or 0
    seats_left = max(capacity - registered, 0) if capacity else 999
    if capacity and body.attendees > seats_left:
        raise HTTPException(
            status_code=409,
            detail={
                "error": "capacity_exceeded",
                "field": "attendees",
                "seats_left": seats_left,
            },
        )

    registration_id = next_id(_db, "event_registrations", "registration_id", "REG-", 4)
    registered_at = bangkok_now_str()[:16]
    parent_name = body.parent_name or lead.get("parent_name")
    _db.execute(
        """
        INSERT INTO event_registrations (
            registration_id, event_id, lead_id, parent_name, attendees,
            registered_via, registered_at, attendance, checked_in_at
        ) VALUES (?,?,?,?,?,?,?,?,?)
        """,
        (
            registration_id,
            event_id,
            body.lead_id,
            parent_name,
            body.attendees,
            body.registered_via,
            registered_at,
            "Registered",
            None,
        ),
    )
    new_registered = registered + body.attendees
    _db.execute(
        "UPDATE events SET registered = ? WHERE event_id = ?",
        (new_registered, event_id),
    )
    _db.commit()
    new_seats = max(capacity - new_registered, 0) if capacity else None
    return {
        "registration_id": registration_id,
        "event_id": event_id,
        "lead_id": body.lead_id,
        "attendees": body.attendees,
        "seats_left": new_seats,
        "attendance": "Registered",
    }


@app.get("/api/registrations", dependencies=[Depends(require_api_key)])
def list_registrations(
    event_id: Optional[str] = None,
    attendance: Optional[str] = None,
    lead_id: Optional[str] = None,
) -> dict[str, Any]:
    rows = [
        row_to_dict(r)
        for r in _db.execute("SELECT * FROM event_registrations ORDER BY registration_id").fetchall()
    ]
    items = []
    for row in rows:
        if event_id and row.get("event_id") != event_id:
            continue
        if attendance and row.get("attendance") != attendance:
            continue
        if lead_id and row.get("lead_id") != lead_id:
            continue
        items.append(row)
    return {"items": items, "count": len(items)}


@app.patch("/api/registrations/{registration_id}", dependencies=[Depends(require_api_key)])
def update_registration(registration_id: str, body: RegistrationUpdate) -> dict[str, Any]:
    row = row_to_dict(
        _db.execute(
            "SELECT * FROM event_registrations WHERE registration_id = ?",
            (registration_id,),
        ).fetchone()
    )
    if not row:
        raise HTTPException(
            status_code=404, detail={"error": "not_found", "field": "registration_id"}
        )
    data = {
        key: value
        for key, value in body.model_dump(exclude_unset=True).items()
        if value is not None and value != ""
    }
    if "attendance" in data and data["attendance"] and "checked_in_at" not in data:
        if data["attendance"] == "Attended" and not row.get("checked_in_at"):
            data["checked_in_at"] = bangkok_now_str()[:16]
    if data:
        cols = [f"{k} = ?" for k in data]
        vals = list(data.values()) + [registration_id]
        _db.execute(
            f"UPDATE event_registrations SET {', '.join(cols)} WHERE registration_id = ?",
            vals,
        )
        _db.commit()
    updated = row_to_dict(
        _db.execute(
            "SELECT * FROM event_registrations WHERE registration_id = ?",
            (registration_id,),
        ).fetchone()
    )
    return updated  # type: ignore[return-value]


@app.post("/api/tasks", status_code=201, dependencies=[Depends(require_api_key)])
def create_task(body: TaskCreate) -> dict[str, Any]:
    task_id = next_id(_db, "tasks", "task_id", "TSK-", 4)
    created_at = bangkok_iso()
    _db.execute(
        """
        INSERT INTO tasks (task_id, lead_id, title, assignee, due_at, priority, status, created_by, created_at)
        VALUES (?,?,?,?,?,?,?,?,?)
        """,
        (
            task_id,
            body.lead_id,
            body.title,
            body.assignee,
            body.due_at,
            body.priority,
            body.status,
            body.created_by,
            created_at,
        ),
    )
    _db.commit()
    return {
        "task_id": task_id,
        "lead_id": body.lead_id,
        "title": body.title,
        "assignee": body.assignee,
        "due_at": body.due_at,
        "priority": body.priority,
        "status": body.status,
        "created_by": body.created_by,
        "created_at": created_at,
    }


@app.get("/api/tasks", dependencies=[Depends(require_api_key)])
def list_tasks(
    assignee: Optional[str] = None,
    status: Optional[str] = None,
) -> dict[str, Any]:
    rows = [row_to_dict(r) for r in _db.execute("SELECT * FROM tasks ORDER BY created_at DESC").fetchall()]
    items = []
    for row in rows:
        if assignee and row.get("assignee") != assignee:
            continue
        if status and row.get("status") != status:
            continue
        items.append(row)
    return {"items": items, "count": len(items)}


@app.get("/api/programmes", dependencies=[Depends(require_api_key)])
def list_programmes(programme: Optional[str] = None) -> dict[str, Any]:
    rows = [
        row_to_dict(r)
        for r in _db.execute("SELECT * FROM programmes ORDER BY programme_code").fetchall()
    ]
    if programme:
        rows = [r for r in rows if r and r.get("programme") == programme]
    return {"items": rows, "count": len(rows)}


@app.get("/api/offers", dependencies=[Depends(require_api_key)])
def list_offers() -> dict[str, Any]:
    rows = [row_to_dict(r) for r in _db.execute("SELECT * FROM offers ORDER BY offer_code").fetchall()]
    return {"items": rows, "count": len(rows)}


@app.get("/api/dashboard/summary", dependencies=[Depends(require_api_key)])
def dashboard_summary() -> dict[str, Any]:
    leads = [row_to_dict(r) for r in _db.execute("SELECT * FROM leads").fetchall()]
    by_status: dict[str, int] = {}
    by_grade: dict[str, int] = {}
    by_source: dict[str, int] = {}
    by_programme: dict[str, int] = {}
    for lead in leads:
        if not lead:
            continue
        by_status[lead.get("status") or "Unknown"] = by_status.get(lead.get("status") or "Unknown", 0) + 1
        if lead.get("grade"):
            by_grade[lead["grade"]] = by_grade.get(lead["grade"], 0) + 1
        by_source[lead.get("source") or "Unknown"] = by_source.get(lead.get("source") or "Unknown", 0) + 1
        by_programme[lead.get("programme") or "Unknown"] = (
            by_programme.get(lead.get("programme") or "Unknown", 0) + 1
        )
    open_tasks = _db.execute(
        "SELECT COUNT(*) AS c FROM tasks WHERE status = 'Open'"
    ).fetchone()["c"]
    return {
        "lead_count": len(leads),
        "by_status": by_status,
        "by_grade": by_grade,
        "by_source": by_source,
        "by_programme": by_programme,
        "open_tasks": open_tasks,
    }


@app.post("/api/admin/reset", dependencies=[Depends(require_api_key)])
def admin_reset() -> dict[str, Any]:
    seed(_db)
    return {"status": "ok", "leads": 8, "tasks": 0, "message": "Seed data restored"}


# --- UI helpers ---


def ui_context(request: Request, **extra: Any) -> dict[str, Any]:
    ctx = {
        "request": request,
        "title": "D13 – Denla Admissions (Mock)",
        "auto_refresh": True,
    }
    ctx.update(extra)
    return ctx


def render(
    request: Request,
    name: str,
    *,
    status_code: int = 200,
    **extra: Any,
) -> HTMLResponse:
    return templates.TemplateResponse(
        request,
        name,
        ui_context(request, **extra),
        status_code=status_code,
    )


@app.get("/", response_class=HTMLResponse)
def ui_dashboard(request: Request) -> HTMLResponse:
    summary = dashboard_summary()
    tasks = [
        row_to_dict(r)
        for r in _db.execute(
            "SELECT * FROM tasks WHERE status = 'Open' ORDER BY CASE priority "
            "WHEN 'Urgent' THEN 0 WHEN 'High' THEN 1 ELSE 2 END, created_at DESC LIMIT 20"
        ).fetchall()
    ]
    logs = [
        row_to_dict(r)
        for r in _db.execute(
            "SELECT * FROM api_log ORDER BY id DESC LIMIT 10"
        ).fetchall()
    ]
    leads = [row_to_dict(r) for r in _db.execute("SELECT * FROM leads").fetchall()]
    return render(
        request,
        "dashboard.html",
        summary=summary,
        tasks=tasks,
        logs=logs,
        leads=leads,
        active="dashboard",
    )


@app.get("/leads", response_class=HTMLResponse)
def ui_leads(
    request: Request,
    programme: Optional[str] = None,
    status: Optional[str] = None,
    grade: Optional[str] = None,
    q: Optional[str] = None,
) -> HTMLResponse:
    result = list_leads(q=q, programme=programme, status=status, grade=grade)
    return render(
        request,
        "leads.html",
        leads=result["items"],
        programme=programme or "",
        status=status or "",
        grade=grade or "",
        q=q or "",
        active="leads",
    )


@app.get("/leads/new", response_class=HTMLResponse)
def ui_new_lead_form(request: Request) -> HTMLResponse:
    return render(request, "lead_new.html", active="new", error=None, auto_refresh=False)


@app.post("/leads/new", response_class=HTMLResponse)
def ui_new_lead_submit(
    request: Request,
    parent_name: str = Form(...),
    mobile_no: str = Form(...),
    child_name: str = Form(...),
    programme: str = Form(...),
    year_group: str = Form(""),
    preferred_start: str = Form(""),
    district: str = Form(""),
    province: str = Form(""),
    email: str = Form(""),
    child_dob: str = Form(""),
    budget_per_year_thb: str = Form(""),
    needs_school_bus: str = Form("N"),
    source: str = Form("Walk-in"),
    notes: str = Form(""),
) -> HTMLResponse:
    try:
        body = LeadCreate(
            parent_name=parent_name,
            mobile_no=mobile_no,
            child_name=child_name,
            programme=programme,
            year_group=year_group or None,
            preferred_start=preferred_start or None,
            district=district or None,
            province=province or None,
            email=email or None,
            child_dob=child_dob or None,
            budget_per_year_thb=int(budget_per_year_thb) if budget_per_year_thb.strip() else None,
            needs_school_bus=needs_school_bus or None,
            source=source,
            notes=notes or None,
            created_by="manual:ui",
        )
        created = create_lead(body)
        return RedirectResponse(url=f"/leads/{created['lead_id']}", status_code=303)
    except HTTPException as exc:
        return render(
            request,
            "lead_new.html",
            status_code=exc.status_code,
            active="new",
            error=exc.detail,
            auto_refresh=False,
        )


@app.get("/leads/{lead_id}", response_class=HTMLResponse)
def ui_lead_detail(request: Request, lead_id: str) -> HTMLResponse:
    try:
        lead = get_lead(lead_id)
    except HTTPException:
        raise HTTPException(status_code=404, detail="Lead not found")
    return render(request, "lead_detail.html", lead=lead, active="leads")


@app.get("/events", response_class=HTMLResponse)
def ui_events(request: Request) -> HTMLResponse:
    events = list_events()["items"]
    regs = {
        e["event_id"]: list_registrations(event_id=e["event_id"])["items"] for e in events
    }
    return render(request, "events.html", events=events, regs=regs, active="events")


@app.post("/registrations/{registration_id}/checkin")
def ui_checkin(registration_id: str, attendance: str = Form("Attended")) -> RedirectResponse:
    update_registration(
        registration_id,
        RegistrationUpdate(attendance=attendance),
    )
    return RedirectResponse(url="/events", status_code=303)


@app.get("/tasks", response_class=HTMLResponse)
def ui_tasks(request: Request) -> HTMLResponse:
    tasks = list_tasks()["items"]
    return render(request, "tasks.html", tasks=tasks, active="tasks")


@app.get("/api-log", response_class=HTMLResponse)
def ui_api_log(request: Request) -> HTMLResponse:
    logs = [
        row_to_dict(r)
        for r in _db.execute("SELECT * FROM api_log ORDER BY id DESC LIMIT 100").fetchall()
    ]
    return render(request, "api_log.html", logs=logs, active="api_log")


@app.post("/admin/reset")
def ui_reset() -> RedirectResponse:
    seed(_db)
    return RedirectResponse(url="/", status_code=303)


@app.exception_handler(HTTPException)
async def http_exception_handler(_request: Request, exc: HTTPException) -> JSONResponse:
    if isinstance(exc.detail, dict):
        content = exc.detail
    else:
        content = {"error": "error", "message": str(exc.detail)}
    return JSONResponse(status_code=exc.status_code, content=content)
