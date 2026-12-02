"""SQLite persistence and CSV seeding for the D13 mock app."""

from __future__ import annotations

import csv
import re
import sqlite3
from pathlib import Path
from typing import Any, Optional

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT.parent / "data"
DB_PATH = ROOT / "d13.db"

LEAD_EXTRA_COLS = (
    "score",
    "grade",
    "score_breakdown",
    "household_id",
    "duplicate_of",
    "flags",
    "recommended_offers",
    "next_action",
    "assigned_to",
    "updated_at",
)


def connect() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def normalize_mobile(raw: Optional[str]) -> str:
    if not raw:
        return ""
    digits = re.sub(r"\D", "", raw)
    if digits.startswith("66") and len(digits) >= 11:
        digits = "0" + digits[2:]
    return digits


def normalize_email(raw: Optional[str]) -> str:
    return (raw or "").strip().lower()


# Thai ↔ Latin surname aliases used by SAME_FAMILY matching (demo seed families).
SURNAME_ALIASES: dict[str, str] = {
    "ธนากร": "thanakorn",
    "thanakorn": "thanakorn",
    "จันทร์เพ็ญ": "chanpen",
    "chanpen": "chanpen",
    "แก้วมณี": "kaewmanee",
    "แก้วมนี": "kaewmanee",  # typo variant on D13-L-00108
    "kaewmanee": "kaewmanee",
    "พูลสวัสดิ์": "poolsawat",
    "poolsawat": "poolsawat",
}

# District aliases so "บางกรวย" matches seed "Bang Kruai", etc.
DISTRICT_ALIASES: dict[str, str] = {
    "บางกรวย": "bang kruai",
    "bang kruai": "bang kruai",
    "bangkruai": "bang kruai",
    "บางพลัด": "bang phlat",
    "bang phlat": "bang phlat",
    "bangphlat": "bang phlat",
    "ปิ่นเกล้า": "bang phlat",
    "pinklao": "bang phlat",
    "บางซื่อ": "bang sue",
    "bang sue": "bang sue",
    "บางบัวทอง": "bang bua thong",
    "bang bua thong": "bang bua thong",
    "เมืองนนทบุรี": "mueang nonthaburi",
    "mueang nonthaburi": "mueang nonthaburi",
    "ตลิ่งชัน": "taling chan",
    "taling chan": "taling chan",
}


def surname_token(name: Optional[str]) -> str:
    if not name:
        return ""
    parts = name.strip().split()
    return parts[-1].lower() if parts else ""


def canonicalize_surname(name: Optional[str]) -> str:
    token = surname_token(name)
    if not token:
        return ""
    return SURNAME_ALIASES.get(token, token)


def canonicalize_district(district: Optional[str]) -> str:
    raw = (district or "").strip().lower()
    if not raw:
        return ""
    compact = re.sub(r"[\s\-]+", "", raw)
    if raw in DISTRICT_ALIASES:
        return DISTRICT_ALIASES[raw]
    if compact in DISTRICT_ALIASES:
        return DISTRICT_ALIASES[compact]
    # Callers often append the province ("บางกรวย นนทบุรี", "Bang Phlat Bangkok").
    for alias in sorted(DISTRICT_ALIASES, key=len, reverse=True):
        if alias in raw:
            return DISTRICT_ALIASES[alias]
    return raw


def _blank_to_none(value: str) -> Optional[str]:
    value = (value or "").strip()
    return value if value else None


def _int_or_none(value: str) -> Optional[int]:
    value = (value or "").strip()
    if not value:
        return None
    try:
        return int(float(value))
    except ValueError:
        return None


def init_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(
        """
        DROP TABLE IF EXISTS api_log;
        DROP TABLE IF EXISTS tasks;
        DROP TABLE IF EXISTS activities;
        DROP TABLE IF EXISTS event_registrations;
        DROP TABLE IF EXISTS events;
        DROP TABLE IF EXISTS leads;
        DROP TABLE IF EXISTS programmes;
        DROP TABLE IF EXISTS offers;

        CREATE TABLE leads (
            lead_id TEXT PRIMARY KEY,
            created_at TEXT,
            created_by TEXT,
            campus TEXT,
            source TEXT,
            source_event_id TEXT,
            parent_name TEXT,
            parent_name_en TEXT,
            mobile_no TEXT,
            mobile_norm TEXT,
            email TEXT,
            line_id TEXT,
            nationality TEXT,
            child_name TEXT,
            child_dob TEXT,
            programme TEXT,
            year_group TEXT,
            preferred_start TEXT,
            district TEXT,
            province TEXT,
            budget_per_year_thb INTEGER,
            needs_school_bus TEXT,
            existing_family TEXT,
            status TEXT,
            notes TEXT,
            score INTEGER,
            grade TEXT,
            score_breakdown TEXT,
            household_id TEXT,
            duplicate_of TEXT,
            flags TEXT,
            recommended_offers TEXT,
            next_action TEXT,
            assigned_to TEXT,
            updated_at TEXT
        );

        CREATE TABLE events (
            event_id TEXT PRIMARY KEY,
            event_type TEXT,
            title_th TEXT,
            title_en TEXT,
            programme TEXT,
            campus TEXT,
            event_date TEXT,
            start_time TEXT,
            end_time TEXT,
            capacity INTEGER,
            registered INTEGER,
            status TEXT
        );

        CREATE TABLE event_registrations (
            registration_id TEXT PRIMARY KEY,
            event_id TEXT,
            lead_id TEXT,
            parent_name TEXT,
            attendees INTEGER,
            registered_via TEXT,
            registered_at TEXT,
            attendance TEXT,
            checked_in_at TEXT
        );

        CREATE TABLE activities (
            activity_id TEXT PRIMARY KEY,
            lead_id TEXT,
            activity_at TEXT,
            activity_type TEXT,
            by_user TEXT,
            outcome TEXT,
            note TEXT
        );

        CREATE TABLE tasks (
            task_id TEXT PRIMARY KEY,
            lead_id TEXT,
            title TEXT,
            assignee TEXT,
            due_at TEXT,
            priority TEXT,
            status TEXT,
            created_by TEXT,
            created_at TEXT
        );

        CREATE TABLE programmes (
            programme_code TEXT PRIMARY KEY,
            programme TEXT,
            campus TEXT,
            curriculum TEXT,
            year_group TEXT,
            year_group_th TEXT,
            dob_from TEXT,
            dob_to TEXT,
            intake TEXT,
            annual_tuition_thb_mock INTEGER,
            seats_capacity INTEGER,
            seats_available INTEGER,
            ai_parent_chat_allowed TEXT,
            notes TEXT
        );

        CREATE TABLE offers (
            offer_code TEXT PRIMARY KEY,
            offer_name_th TEXT,
            offer_name_en TEXT,
            applies_to TEXT,
            eligibility_rule TEXT,
            value_mock TEXT,
            source TEXT
        );

        CREATE TABLE api_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            method TEXT,
            path TEXT,
            status INTEGER,
            ms INTEGER,
            created_by TEXT,
            created_at TEXT
        );
        """
    )
    conn.commit()


def _read_csv(name: str) -> list[dict[str, str]]:
    path = DATA_DIR / name
    with path.open(newline="", encoding="utf-8-sig") as fh:
        return list(csv.DictReader(fh))


def seed(conn: sqlite3.Connection) -> None:
    init_schema(conn)

    for row in _read_csv("d13_leads.csv"):
        conn.execute(
            """
            INSERT INTO leads (
                lead_id, created_at, created_by, campus, source, source_event_id,
                parent_name, parent_name_en, mobile_no, mobile_norm, email, line_id,
                nationality, child_name, child_dob, programme, year_group,
                preferred_start, district, province, budget_per_year_thb,
                needs_school_bus, existing_family, status, notes
            ) VALUES (
                ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?
            )
            """,
            (
                row["lead_id"],
                _blank_to_none(row["created_at"]),
                _blank_to_none(row["created_by"]),
                _blank_to_none(row["campus"]),
                _blank_to_none(row["source"]),
                _blank_to_none(row["source_event_id"]),
                _blank_to_none(row["parent_name"]),
                _blank_to_none(row["parent_name_en"]),
                _blank_to_none(row["mobile_no"]),
                normalize_mobile(row["mobile_no"]),
                _blank_to_none(row["email"]),
                _blank_to_none(row["line_id"]),
                _blank_to_none(row["nationality"]),
                _blank_to_none(row["child_name"]),
                _blank_to_none(row["child_dob"]),
                _blank_to_none(row["programme"]),
                _blank_to_none(row["year_group"]),
                _blank_to_none(row["preferred_start"]),
                _blank_to_none(row["district"]),
                _blank_to_none(row["province"]),
                _int_or_none(row["budget_per_year_thb"]),
                _blank_to_none(row["needs_school_bus"]),
                _blank_to_none(row["existing_family"]),
                _blank_to_none(row["status"]),
                _blank_to_none(row["notes"]),
            ),
        )

    for row in _read_csv("d13_events.csv"):
        conn.execute(
            """
            INSERT INTO events (
                event_id, event_type, title_th, title_en, programme, campus,
                event_date, start_time, end_time, capacity, registered, status
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
            """,
            (
                row["event_id"],
                _blank_to_none(row["event_type"]),
                _blank_to_none(row["title_th"]),
                _blank_to_none(row["title_en"]),
                _blank_to_none(row["programme"]),
                _blank_to_none(row["campus"]),
                _blank_to_none(row["event_date"]),
                _blank_to_none(row["start_time"]),
                _blank_to_none(row["end_time"]),
                _int_or_none(row["capacity"]),
                _int_or_none(row["registered"]) or 0,
                _blank_to_none(row["status"]),
            ),
        )

    for row in _read_csv("d13_event_registrations.csv"):
        conn.execute(
            """
            INSERT INTO event_registrations (
                registration_id, event_id, lead_id, parent_name, attendees,
                registered_via, registered_at, attendance, checked_in_at
            ) VALUES (?,?,?,?,?,?,?,?,?)
            """,
            (
                row["registration_id"],
                _blank_to_none(row["event_id"]),
                _blank_to_none(row["lead_id"]),
                _blank_to_none(row["parent_name"]),
                _int_or_none(row["attendees"]) or 1,
                _blank_to_none(row["registered_via"]),
                _blank_to_none(row["registered_at"]),
                _blank_to_none(row["attendance"]),
                _blank_to_none(row["checked_in_at"]),
            ),
        )

    for row in _read_csv("d13_activities.csv"):
        conn.execute(
            """
            INSERT INTO activities (
                activity_id, lead_id, activity_at, activity_type, by_user, outcome, note
            ) VALUES (?,?,?,?,?,?,?)
            """,
            (
                row["activity_id"],
                _blank_to_none(row["lead_id"]),
                _blank_to_none(row["activity_at"]),
                _blank_to_none(row["activity_type"]),
                _blank_to_none(row["by"]),
                _blank_to_none(row["outcome"]),
                _blank_to_none(row["note"]),
            ),
        )

    for row in _read_csv("programmes.csv"):
        conn.execute(
            """
            INSERT INTO programmes (
                programme_code, programme, campus, curriculum, year_group, year_group_th,
                dob_from, dob_to, intake, annual_tuition_thb_mock, seats_capacity,
                seats_available, ai_parent_chat_allowed, notes
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            """,
            (
                row["programme_code"],
                _blank_to_none(row["programme"]),
                _blank_to_none(row["campus"]),
                _blank_to_none(row["curriculum"]),
                _blank_to_none(row["year_group"]),
                _blank_to_none(row["year_group_th"]),
                _blank_to_none(row["dob_from"]),
                _blank_to_none(row["dob_to"]),
                _blank_to_none(row["intake"]),
                _int_or_none(row["annual_tuition_thb_mock"]),
                _int_or_none(row["seats_capacity"]),
                _int_or_none(row["seats_available"]),
                _blank_to_none(row["ai_parent_chat_allowed"]),
                _blank_to_none(row["notes"]),
            ),
        )

    for row in _read_csv("packages_offers.csv"):
        conn.execute(
            """
            INSERT INTO offers (
                offer_code, offer_name_th, offer_name_en, applies_to,
                eligibility_rule, value_mock, source
            ) VALUES (?,?,?,?,?,?,?)
            """,
            (
                row["offer_code"],
                _blank_to_none(row["offer_name_th"]),
                _blank_to_none(row["offer_name_en"]),
                _blank_to_none(row["applies_to"]),
                _blank_to_none(row["eligibility_rule"]),
                _blank_to_none(row["value_mock"]),
                _blank_to_none(row["source"]),
            ),
        )

    conn.commit()


def row_to_dict(row: Optional[sqlite3.Row]) -> Optional[dict[str, Any]]:
    if row is None:
        return None
    return {k: row[k] for k in row.keys()}


def next_id(conn: sqlite3.Connection, table: str, column: str, prefix: str, width: int) -> str:
    cur = conn.execute(
        f"SELECT {column} FROM {table} WHERE {column} LIKE ? ORDER BY {column} DESC LIMIT 1",
        (f"{prefix}%",),
    )
    row = cur.fetchone()
    if not row:
        # Seed maxima: leads 00108, regs 0005, acts 0007, tasks none → start after those
        defaults = {
            "D13-L-": 108,
            "REG-": 5,
            "ACT-": 7,
            "TSK-": 0,
        }
        n = defaults.get(prefix, 0) + 1
        return f"{prefix}{n:0{width}d}"
    last = row[0]
    num = int(re.sub(r"\D", "", last[len(prefix) :]) or "0")
    return f"{prefix}{num + 1:0{width}d}"
