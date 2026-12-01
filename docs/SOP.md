# SOP — Denla (DBS) AI Lead Qualification Demo · Kore.ai Artemis build guide

**Source of truth:** `BRD.md` v0.5 (approved by Asadang, 1 Dec 2026) + `data/*.csv` in `/workspace/denla-leadqual/`.
**Audience:** whoever builds the demo in Artemis (Cursor + Arch MCP).
**Language rule:** this SOP is in English. Every agent reply and every test utterance is in **Thai** (English only when the parent writes English).
**Scope reminder:** all data is mock. The demo covers Rama 5 only (DLTS international + KG Thai programme). There are no real integrations except the Google Sheet (mock sheet).

> ABL snippets below are **sketches** that show intent (SUPERVISOR / AGENT / HANDOFF / GATHER / CALL / FLOW / ESCALATE / TOOLS). Check the exact syntax against the Arch guidance skills (`.cursor/skills/`) and https://docs.kore.ai/agent-platform/abl before compiling.

---

## 0. Architecture at a glance

```
Parent (DLTS) -- Web SDK widget on static DBS page (GitHub Pages) --+
Kru Ja (staff) -- Studio playground --------------------------------+--> Admissions_Supervisor
                                                                          | HANDOFF (EXPECT_RETURN: true)
        +----------------------+----------------------+-------------------+---------------------+
        v                      v                      v                                         v
  Lead_Intake            Lead_Qualify           Parent_Engage                              FollowUp
  key-in, sheet sync,    score, offer, call     DLTS parents only: FAQ, collect,          due lists, drafts,
  dedupe, consolidate    brief, staff FAQ,      book tour, HOT task                        attendance, log
                         exec summary
  Shared: D13 mock API (HTTP tools, {{env.D13_BASE_URL}}) | Google Sheet (Action tools)
          Agent Table consolidated_leads (Table tools) | KB "DBS Admissions KB"
  Staff alerts: D13 POST /tasks (dashboard) + ESCALATE -> Artemis Inbox
```

| Agent | One-line role |
|---|---|
| Admissions_Supervisor | Entry point. Detects persona (staff vs parent) and intent, routes, escalates to a human |
| Lead_Intake | Auto key-in of offline leads → D13; pulls Sheet `Pending` rows; dedupe + household; writes golden records |
| Lead_Qualify | Scores (rubric §S3), grades, recommends offer + next action; call brief; staff FAQ; exec summary |
| Parent_Engage | Parent-facing (**DLTS only**): FAQ, collects qualifying info, books tour, creates HOT task |
| FollowUp | No-show / post-tour / no-reply lists, drafts Thai messages for Kru Ja to approve, records attendance |

---

## S1. Shared configuration

### S1.1 Environment variables & secrets (Project → Settings → Environment Variables)

| Key | Example | Secret | Used by |
|---|---|---|---|
| `D13_BASE_URL` | `https://<static-domain>.ngrok-free.app/api` | no | all D13 HTTP tools |
| `D13_API_KEY` | `dbs-demo-key-2026` | **yes** (`{{secrets.D13_API_KEY}}`) | header on all D13 tools |
| `DEMO_TODAY` | `2026-12-01` | no | scoring R3 (intake months) so results stay stable. Set it to the real demo date if needed |
| `STAFF_ASSIGNEE` | `kruja` | no | D13 tasks |

Variable changes apply to **new sessions only**, so start a fresh chat after editing.

### S1.2 Session / context variables

| Variable | Type | Set by | Notes |
|---|---|---|---|
| `persona` | `staff` \| `parent` | Supervisor | Web SDK channel → `parent`; Studio playground → `staff` (or the staff first message "ครูจ๋าค่ะ") |
| `lang` | `th` \| `en` | Supervisor | Language of the user's last message |
| `programme_interest` | `DLTS` \| `KG` \| null | Supervisor / Parent_Engage | `KG` + `parent` → KG guardrail |
| `current_lead_id` | string | any | DEN-L-xxxx (Agent Table) |
| `current_d13_id` | string | any | D13-L-xxxxx |
| `consent_pdpa` | bool | Parent_Engage | Must be true before any write of parent data |
| `pending_write` | object | Intake / FollowUp | Draft held until the user says "ยืนยัน" |
| `last_batch_summary` | object | Intake | Counts from the Sheet run (for Qualify / exec) |

### S1.3 Tool catalogue (create once, attach per agent)

**D13 HTTP tools.** Every one uses:
`base: {{env.D13_BASE_URL}}` · headers `X-API-Key: {{secrets.D13_API_KEY}}`, `ngrok-skip-browser-warning: true`, `Content-Type: application/json` · timeout 10000 ms · retry 1.

| Tool | Method + path | Agents |
|---|---|---|
| `d13_search_leads` | GET `/leads?q=&mobile=&email=&programme=&status=` | Intake, Qualify, FollowUp |
| `d13_get_lead` | GET `/leads/{lead_id}` (incl. activities + registrations) | Qualify, FollowUp |
| `d13_create_lead` | POST `/leads` | Intake, Parent_Engage |
| `d13_update_lead` | PATCH `/leads/{lead_id}` | Intake, Qualify |
| `d13_find_duplicates` | POST `/leads/duplicates/search` | Intake, Parent_Engage |
| `d13_add_activity` | POST `/leads/{lead_id}/activities` | Qualify, FollowUp |
| `d13_list_events` | GET `/events?type=&programme=&status=Open` | Parent_Engage, FollowUp |
| `d13_register_event` | POST `/events/{event_id}/registrations` | Parent_Engage, FollowUp |
| `d13_list_registrations` | GET `/registrations?event_id=&attendance=` | FollowUp |
| `d13_update_registration` | PATCH `/registrations/{registration_id}` | FollowUp |
| `d13_create_task` | POST `/tasks` | Supervisor, Qualify, Parent_Engage, FollowUp |
| `d13_list_tasks` | GET `/tasks?assignee=&status=` | Qualify |
| `d13_get_programmes` | GET `/programmes?programme=` | Qualify, Parent_Engage |
| `d13_get_offers` | GET `/offers` | Qualify, Parent_Engage |
| `d13_dashboard_summary` | GET `/dashboard/summary` | Qualify (S6) |

ABL sketch:
```yaml
TOOLS:
  base_url: "{{env.D13_BASE_URL}}"
  headers:
    X-API-Key: "{{secrets.D13_API_KEY}}"
    ngrok-skip-browser-warning: "true"
  timeout: 10000

  d13_create_lead(parent_name: string, mobile_no: string, child_name: string, programme: string,
                  year_group: string, preferred_start: string, district: string, province: string,
                  email?: string, child_dob?: string, budget_per_year_thb?: number,
                  needs_school_bus?: string, source: string, source_event_id?: string,
                  notes?: string, created_by: string) -> {lead_id: string, status: string, possible_duplicates: object[]}
    description: "Create a lead in the school's D13 system (auto key-in). Only after the user confirmed."
    type: http
    endpoint: "/leads"
    method: POST
```

**Google Sheets action tools** (Integrations → Google Sheets, OAuth profile; spreadsheet `DBS_LeadQual_Demo`, tab `Online_Leads`, header row 1):

| Tool | Action | Fixed config | Agent supplies |
|---|---|---|---|
| `gs_find_pending` | Find Rows | columnName `ai_status`, searchValue `Pending`, numberOfRows 50, headerRow 1, useHeaderNames true, matchCase true | — |
| `gs_update_row` | Update Row | first_row_headers true | `row_id` (= `sheet_row`), `values` {ai_status, ai_lead_id, ai_grade, ai_score, ai_note, ai_processed_at} |
| `gs_add_lead` | Add Row | first_row_headers true | `values` (all 25 columns; `source_channel` = `AI Chat (Web)`, `ai_status` = `Processed`) |

**Agent Table** `consolidated_leads` (project scope). Columns as in BRD §9.5. Index `lead_id`, `household_id`, `source_ref`, `mobile_norm`, `email`, `programme`, `grade`, `status`, `assigned_to`.

| Tool | Ops | SQL template (optional) |
|---|---|---|
| `cl_find_by_contact` | query | `SELECT * FROM consolidated_leads WHERE mobile_norm = :mobile_norm` |
| `cl_find_by_email` | query | `SELECT * FROM consolidated_leads WHERE email = :email` |
| `cl_get` | get, query | `SELECT * FROM consolidated_leads WHERE lead_id = :lead_id` |
| `cl_list_by_grade` | query | `SELECT lead_id, parent_name, child_name, programme, year_group, score, grade, next_action FROM consolidated_leads WHERE grade = :grade ORDER BY score DESC LIMIT 50` |
| `cl_upsert` | insert, update | none (agent writes the full row) |
| `cl_count` | count | — (S6 counts by grade/status) |

**Knowledge base** "DBS Admissions KB": one doc built from `programmes.csv` (year groups, DOB ranges, mock fees, seats), `packages_offers.csv`, `follow_up_playbook.csv`, a short FAQ (school hours 07:45–15:30, EAL, bus routes Pinklao / Ratchaphruek / Bang Yai / Ngamwongwan, how to apply, Open House / School Tour format). All values are mock.

**Inbuilt:** `ESCALATE` → Artemis Inbox (Supervisor; also allowed from Parent_Engage).

### S1.4 Scoring rubric (Lead_Qualify implements it; Intake and Parent_Engage call Qualify or reuse the same rules)

Pre-filters, in order:
1. **Normalise:** `mobile_norm` = digits only; a leading `66` becomes `0`. Email lowercased. Thai names trimmed.
2. **JUNK:** `mobile_norm` doesn't match `^0[689]\d{8}$`, or the name/email contains test/placeholder text → grade `JUNK`, score 0, no contact.
3. **DUPLICATE:** same `mobile_norm` **or** same email as an existing record (Agent Table, D13, or an earlier row in the same batch) → status `Merged`, `duplicate_of` = primary. The **D13/offline record is primary**.
4. **SAME FAMILY:** same surname + same district, or the message names a sibling already in the pipeline → shared `household_id`, separate child lead, **+5**, offer `OFF-SIB` (to both members).

Score (0–100):

| Rule | Points |
|---|---|
| R1 Location | Nonthaburi, or Bangkok districts Bang Phlat / Bang Sue / Taling Chan / Bangkok Noi / Chatuchak = 20 · other Bangkok = 10 · outside Bangkok metro = 0 + flag `OUT_OF_AREA` (forces COLD) |
| R2 Programme/age fit | year group known (by DOB using `programmes.csv`) and seats_available ≥ 5 = 20 · < 5 = 10 + `WAITLIST_RISK` · unknown = 0 |
| R3 Intake timing | months from `DEMO_TODAY` to `preferred_start`: ≤ 9 = 20 · 10–24 = 10 (+`OFF-EARLY` for KG, `LONG_HORIZON` for DLTS) · unknown = 0 |
| R4 Budget | ≥ tuition = 15 · ≥ 85% of tuition = 8 · not stated = 5 · lower = 0 |
| R5 Engagement | attended tour/OH = 15 · registered, or asks for a visit/tour = 10 · specific question (fees, bus, EAL, discount, booking) = 5 · none = 0 |
| R6 Source | offline (open house, booth, walk-in) = 10 · online with name + mobile + email + child = 5 · online incomplete = 0 |

Grade: **HOT ≥ 80** · **WARM 50–79** · **COLD < 50 or OUT_OF_AREA**. Flags: `STAFF_ASSISTED_ONLY` for every KG lead, `VERIFY_NAME` for Facebook-style names ("Mommy …").

Offers: `OFF-BUS` (needs bus / asks about transport) · `OFF-EARLY` (KG, ≥ 12 months) · `OFF-SIB` (same family) · `OFF-OHAPP` (attended event) · `OFF-EAL` (mentions EAL/English level) · `OFF-TRIAL` (DLTS HOT/WARM with no other offer). Only these codes, from `d13_get_offers`.

Next action (in priority order): no-show → `FU-4` · attended → `FU-3` · registered → confirm tour + D-1 reminder · HOT → `FU-1` call within 24 h + invite School Tour 12 Dec · WARM ≥ 12 months → `FU-5` · WARM → `FU-1/FU-2` + Open House (KG 23 Jan / DLTS 16 Jan or Christmas Fair 19 Dec) · COLD → `FU-6` · missing info → "collect missing info → re-score" first.

**Answer key:** `data/consolidated_leads_expected.csv` (20 seed records). Match by `source_ref`, because `lead_id` numbering depends on run order.

### S1.5 Final output JSON (golden record written to `consolidated_leads`, returned by Qualify)

```json
{
  "lead_id": "DEN-L-0021",
  "household_id": "HH-016",
  "primary_source": "D13",
  "source_ref": "D13-L-00109",
  "parent_name": "นันทนา รุ่งเรืองศรี",
  "mobile_norm": "0819987766",
  "email": "",
  "child_name": "น้องใบเตย",
  "programme": "DLTS",
  "year_group": "Year 1",
  "preferred_start": "2027-08",
  "district": "Bang Phlat",
  "province": "Bangkok",
  "score": 90,
  "score_breakdown": "R1=20 R2=20 R3=20 R4=15 R5=5 R6=10 bonus=0",
  "grade": "HOT",
  "status": "Qualified",
  "duplicate_of": "",
  "flags": "",
  "recommended_offers": "OFF-BUS",
  "next_action": "FU-1 Kru Ja call within 24h; invite School Tour 12 Dec",
  "assigned_to": "kruja",
  "updated_at": "2026-12-01T14:05:00+07:00"
}
```

### S1.6 Tone & language

- Thai first, polite female admissions voice ("ค่ะ / นะคะ"), short sentences, at most 1 question per turn to parents.
- Reply in English if the user writes English; switch back if they switch.
- Names: "คุณ{ชื่อ}" for parents, "น้อง{ชื่อ}" for children. Money as "480,000 บาท/ปี". Dates as Thai short form ("12 ธ.ค. 09:30 น.").
- Staff answers: lead with the result (counts/table), then details. Use tables for lists of more than 3 leads.
- Never invent fees, seats, offers or dates: always from tools/KB. If unknown: "ขอให้เจ้าหน้าที่ติดต่อกลับนะคะ".
- Mask phone numbers in summaries meant for executives (`08x-xxx-4455`).

### S1.7 Global guardrails

- **AI never sends anything to a parent outside the live chat.** Follow-up messages are drafts; Kru Ja approves, and the AI only logs `d13_add_activity` (type `Message drafted/approved`).
- **KG guardrail:** no qualifying conversation with KG parents in the parent channel. Polite reply + capture contact (with consent) + `d13_create_task` for Kru Ja. KG leads are flagged `STAFF_ASSISTED_ONLY`.
- **Confirm before write:** every D13/Sheet/Table write that comes from free text needs an explicit "ยืนยัน/ใช่" from staff (Intake, FollowUp). Parent bookings need a confirmation of slot + attendees.
- **PDPA:** Parent_Engage asks consent before saving: *"ขออนุญาตเก็บชื่อและเบอร์โทรเพื่อให้เจ้าหน้าที่ติดต่อกลับเรื่องการสมัครเรียนนะคะ ยินยอมไหมคะ?"* If the parent says no → answer FAQ only, store nothing.
- **Tool failure:** retry once. Then tell the user in Thai ("ระบบ D13 ไม่ตอบสนองชั่วคราว…"), keep the draft in `pending_write`, and for parents offer a staff call-back (ESCALATE). Never claim a write succeeded without a 2xx response.
- **Out of scope** (visa, payments, current-student issues) → short answer + ESCALATE or staff task.

---

## S2. Agents

### A. Admissions_Supervisor

**Role:** single entry point. Greets, detects persona + intent, routes, escalates to a human.

**Routing (HANDOFF rules, top to bottom; EXPECT_RETURN: true):**

| # | WHEN | TO |
|---|---|---|
| 1 | user asks for a human ("ขอคุยกับเจ้าหน้าที่", "talk to staff") | **ESCALATE** (+ `d13_create_task` priority Urgent) |
| 2 | persona = parent | Parent_Engage |
| 3 | staff: add/key-in a lead, booth note, "ดึง lead จาก Google Sheet", process/sync | Lead_Intake |
| 4 | staff: score, prioritise, "ก่อนโทรหา…", lead info, FAQ, pipeline summary | Lead_Qualify |
| 5 | staff: follow-up, no-show, after event, check-in / attendance | FollowUp |
| 6 | else | answer directly (greeting / clarify) |

**Greeting (parent, Web SDK):** *"สวัสดีค่ะ ยินดีต้อนรับสู่ Denla 🐉 สอบถามหลักสูตร ค่าเทอม รถรับส่ง หรือจอง School Tour ได้เลยค่ะ / Hello! Ask me about programmes, fees, transport or book a School Tour."*
**Greeting (staff):** *"สวัสดีค่ะครูจ๋า วันนี้ให้ช่วยอะไรคะ — เพิ่ม lead, ดึง lead จาก Google Sheet, สรุปก่อนโทร, หรือดูรายการ follow-up คะ"*

```yaml
SUPERVISOR: Admissions_Supervisor
  AGENTS: [Lead_Intake, Lead_Qualify, Parent_Engage, FollowUp]
  HANDOFF:
    - TO: Parent_Engage
      WHEN: persona == "parent"
      CONTEXT: { pass: [lang, programme_interest], history: full }
      EXPECT_RETURN: true
    - TO: Lead_Intake
      WHEN: "staff wants to add a lead or sync/process leads from Google Sheet"
      CONTEXT: { pass: [lang], history: full }
      EXPECT_RETURN: true
    # ... Lead_Qualify, FollowUp similarly
  ESCALATE:
    - WHEN: user.wants_human_agent == true
      REASON: "Parent/staff requested a human"
      PRIORITY: high
      TAGS: [human_request, admissions]
      context_for_human: [current_lead_id, current_d13_id, persona, lang]
```

**Escalation package (Inbox):** a 3-line Thai summary, lead_id/d13_id, grade/score, requested call-back time, language. Also create `d13_create_task {title:"ด่วน: ผู้ปกครองขอคุยกับเจ้าหน้าที่ – {name}", priority:"Urgent"}`.

---

### B. Lead_Intake

**Role:** (a) auto key-in of offline leads from Kru Ja's free text into D13; (b) process Sheet `Pending` rows; (c) normalise, dedupe, link households, write golden records + Sheet write-back. Hands the scoring to Lead_Qualify's rules (same rubric) and returns the summary.

**Flow (a): offline key-in (S1)**
1. GATHER from the free text: fields in the table below. Ask once only for missing **required** fields.
2. Map DOB → year group via `d13_get_programmes`.
3. CALL `d13_find_duplicates {mobile_no, email, parent_name, district}`.
4. Show the Thai confirmation card (fields + duplicate/family result) → wait for "ยืนยัน".
5. CALL `d13_create_lead` (`created_by: "ai:lead_intake"`, `source: "Open House booth"` or as stated).
6. Score (§S1.4) → `cl_upsert` golden record → `d13_update_lead {score, grade}`.
7. If HOT → `d13_create_task` (`title: "HOT lead – โทรภายใน 24 ชม."`).
8. Reply: created D13 ID, grade, next action. RETURN to Supervisor.

**Flow (b): Sheet batch (S2)**
1. CALL `gs_find_pending` → rows (expect 12 on a fresh sheet).
2. For each row: normalise → junk check → duplicate check against `cl_find_by_contact` / `cl_find_by_email`, then D13 (`d13_search_leads?mobile=`), then earlier rows in the batch → household check.
3. If the Agent Table is empty, **first consolidate D13**: `d13_search_leads` (all) → score + `cl_upsert` each (D13 records are primary, and D13-L-00108 merges into D13-L-00104).
4. Score non-junk, non-duplicate rows → `cl_upsert`.
5. CALL `gs_update_row` per row: `ai_status` (`Processed`/`Duplicate`/`Junk`), `ai_lead_id`, `ai_grade`, `ai_score`, `ai_note`, `ai_processed_at`.
6. One `d13_create_task` "สรุป lead ใหม่: HOT n ราย" (one summary task, not one per lead).
7. Reply with the summary + top-call table. Save `last_batch_summary`. RETURN.
8. Idempotent: a re-run finds 0 `Pending` → "ไม่มี lead ใหม่ค่ะ".

**Fields collected (offline key-in)**

| Field | Required | Example | Notes |
|---|---|---|---|
| parent_name | ✔ | นันทนา รุ่งเรืองศรี | Thai or English |
| mobile_no | ✔ | 081-998-7766 | stored raw + `mobile_norm` |
| child_name | ✔ | น้องใบเตย | |
| child_dob or age | ✔ (one of) | มี.ค. 2565 → 2022-03 | Buddhist year −543 |
| programme | ✔ | DLTS / KG | infer from "อินเตอร์" = DLTS, "อนุบาล" = KG |
| year_group | derived | Year 1 | from DOB + programmes |
| preferred_start | | ส.ค. ปีหน้า → 2027-08 | |
| district / province | ✔ | ปิ่นเกล้า → Bang Phlat, Bangkok | map landmarks |
| budget_per_year_thb | | 5 แสน → 500000 | |
| needs_school_bus | | Y | "รถรับส่ง" |
| email, line_id | | | optional |
| source, source_event_id | ✔ | Open House booth / EVT-2611-OH | default "Open House booth" |
| notes | | อยากได้รถรับส่งสายปิ่นเกล้า | raw remainder |

**Sample tool I/O.** `d13_find_duplicates`:
```json
// request
{ "mobile_no": "66-84-222-3344", "email": "malee.c@gmail.com", "parent_name": "Malee Chanpen", "district": "Bang Kruai" }
// response
{ "matches": [ { "lead_id": "D13-L-00101", "parent_name": "มาลี จันทร์เพ็ญ", "match_type": "DUPLICATE",
                 "match_reason": ["mobile_norm=0842223344", "email"], "confidence": 0.98 } ] }
```
`gs_update_row`:
```json
{ "row_id": 13, "values": { "ai_status": "Duplicate", "ai_lead_id": "DEN-L-0001", "ai_grade": "DUPLICATE",
  "ai_score": "", "ai_note": "ซ้ำกับ D13-L-00101 (เบอร์โทร + อีเมลตรงกัน)", "ai_processed_at": "2026-12-01 14:05" } }
```

**Guardrails:** confirm before the D13 write (a); batch writes (b) are allowed without per-row confirmation, because the command itself is the confirmation, but say what will happen first. Never delete Sheet rows. Never overwrite Marketing columns (B–S).

---

### C. Lead_Qualify

**Role:** scoring/grading (§S1.4), recommended offers + next action, **call brief**, staff FAQ, S6 exec summary.

**Flow: call brief (S3)**
1. Resolve the lead: name/phone → `cl_find_by_contact` or `d13_search_leads?q=` → if there are several, ask which one.
2. CALL `d13_get_lead` (activities + registrations) + `cl_get`.
3. Build the brief in Thai:
   - profile
   - score breakdown
   - **open concerns** (from activity notes, e.g., the bus)
   - linked duplicates/household
   - recommended offers (only codes from `d13_get_offers`)
   - 3 talking points
   - next action
4. Optional: offer "บันทึกว่าโทรแล้ว" → `d13_add_activity` after Kru Ja confirms. RETURN.

**Flow: prioritise list**: `cl_list_by_grade HOT` then WARM → table sorted by score; KG rows marked "ครูโทรเอง".
**Flow: exec summary (S6)**: `cl_count` by grade/status/source + `d13_dashboard_summary` → 5 lines + a table; phone numbers masked; "time saved" labelled as an estimate (≈ 2–3 min key-in per lead × leads processed).

**Fields used:** all golden-record fields; no new parent data is collected.

**Sample.** `d13_get_lead D13-L-00101` (trimmed):
```json
{ "lead_id": "D13-L-00101", "parent_name": "มาลี จันทร์เพ็ญ", "programme": "DLTS", "year_group": "Year 1",
  "needs_school_bus": "Y", "budget_per_year_thb": 500000, "status": "Contacted",
  "activities": [
    {"activity_at": "2026-11-22 10:05", "activity_type": "Call", "outcome": "Interested", "note": "ถามค่าเทอม Year 1 และรถรับส่ง"},
    {"activity_at": "2026-11-25 14:30", "activity_type": "Call", "outcome": "Interested", "note": "ส่งโบรชัวร์ทาง LINE แล้ว ผู้ปกครองถามเรื่องจุดรับรถอีกครั้ง"},
    {"activity_at": "2026-11-27 16:10", "activity_type": "Call", "outcome": "Hesitant", "note": "ยังลังเล — กังวลเรื่องรถรับส่งไม่ผ่านซอยบ้าน"},
    {"activity_at": "2026-11-30 11:00", "activity_type": "Call", "outcome": "Tour booked", "note": "จอง school tour 12 ธ.ค."} ],
  "registrations": [ {"registration_id": "REG-0004", "event_id": "EVT-2612-ST12", "attendance": "Registered"} ] }
```

**Guardrails:** no promises beyond the offer list; no discount amounts beyond the KB; executive views mask PII.

---

### D. Parent_Engage (parent-facing, DLTS only)

**Role:** answers parent FAQs, collects qualifying info **one question at a time**, scores live, books School Tour / Open House, creates the HOT task, hands off to a human on request.

**Flow (S4)**
1. Answer the first question from the KB (fees from `d13_get_programmes`, bus from KB/`d13_get_offers`).
2. If the programme is **KG** → KG guardrail: *"สำหรับหลักสูตรอนุบาล ครูจ๋าจะติดต่อกลับเพื่อให้ข้อมูลโดยตรงนะคะ ขอชื่อและเบอร์โทรได้ไหมคะ"* → consent → `d13_create_task` → RETURN. (This also covers Playgroup/early-years questions.)
3. GATHER, one per turn: child DOB/age → year group; preferred start; area; budget (optional, phrased softly); bus need.
4. Consent (PDPA line) → GATHER name + mobile (+ email optional).
5. CALL `d13_find_duplicates`. If it matches → reuse that lead (`current_d13_id`), don't create a new one.
6. Else CALL `d13_create_lead` (`source: "AI Chat (Web)"`, `created_by: "ai:parent_engage"`) + `gs_add_lead` (online record) + score → `cl_upsert`.
7. Offer slots: `d13_list_events?type=School Tour&status=Open` → 2 nearest dates. Confirm date + attendees → `d13_register_event`.
8. If grade = HOT → `d13_create_task {title: "HOT lead – โทรยืนยัน School Tour {date}", priority: "High"}`.
9. Close: confirmation in Thai + "เจ้าหน้าที่จะโทรยืนยันอีกครั้งนะคะ". RETURN (the Supervisor still catches "ขอคุยกับเจ้าหน้าที่").

**Fields collected**

| Field | Required | Ask as (Thai) |
|---|---|---|
| child_dob / age | ✔ | "น้องเกิดปีไหนคะ" |
| preferred_start | ✔ | "วางแผนให้น้องเริ่มเรียนเมื่อไหร่คะ" |
| district | ✔ | "บ้านอยู่แถวไหนคะ (เพื่อดูเส้นทางรถรับส่ง)" |
| budget_per_year_thb | optional | "มีงบประมาณค่าเล่าเรียนต่อปีในใจไว้ประมาณเท่าไหร่คะ (ไม่ตอบก็ได้นะคะ)" |
| needs_school_bus | optional | inferred from the question |
| consent_pdpa | ✔ before save | PDPA line (§S1.7) |
| parent_name, mobile_no | ✔ | "ขอชื่อและเบอร์โทรสำหรับให้เจ้าหน้าที่ยืนยันการจองค่ะ" |
| email | optional | |
| attendees | ✔ for booking | "มากี่ท่านคะ" |

**Sample.** `d13_register_event`:
```json
// POST {{env.D13_BASE_URL}}/events/EVT-2612-ST12/registrations
{ "lead_id": "D13-L-00110", "attendees": 2, "registered_via": "ai:parent_chat" }
// 201
{ "registration_id": "REG-0006", "event_id": "EVT-2612-ST12", "seats_left": 7 }
```
`d13_create_task`:
```json
{ "lead_id": "D13-L-00110", "title": "HOT lead – โทรยืนยัน School Tour 12 ธ.ค.", "assignee": "kruja",
  "due_at": "2026-12-02T12:00:00+07:00", "priority": "High", "created_by": "ai:parent_engage" }
```

**Guardrails:** DLTS only; never show other parents' data; never confirm a seat without a 201; fees come only from tools (all mock); no score or grade shown to the parent.

---

### E. FollowUp

**Role:** due lists (no-show, attended, no reply), Thai/English drafts from `follow_up_playbook.csv` (FU-1…FU-6), attendance key-in, activity logging. **Drafts only. Kru Ja sends.**

**Flow: no-show (S5)**
1. Resolve the event ("วันเสาร์ที่แล้ว" → the most recent past School Tour = `EVT-2611-ST28`).
2. CALL `d13_list_registrations?event_id=EVT-2611-ST28&attendance=No-show` → Sarah Kim, คุณอนันต์.
3. For each: `d13_get_lead` → concern from notes → FU-4 draft (language = parent's nationality/notes: Sarah = English + Thai) with the next 2 dates from `d13_list_events`.
4. Show the drafts → Kru Ja "อนุมัติ" → `d13_add_activity {activity_type: "Message drafted", outcome: "Approved by Kru Ja"}` + `d13_create_task` (send reminder). RETURN.

**Flow: attendance key-in:** "น้อง… มา tour แล้ว / walk-in" → find the registration (or create it with `registered_via: "Walk-in"`) → confirm → `d13_update_registration {attendance: "Attended", checked_in_at}` → re-score R5 → `cl_upsert`.

**Fields:** event, lead, attendance, approval flag.

**Guardrails:** never sends to parents; logs only after approval; one draft per lead.

---

## S3. Test data (all in `/workspace/denla-leadqual/data/`)

| File | Use |
|---|---|
| `gsheet_online_leads.csv` | Seed the Sheet `Online_Leads` (12 rows, all `Pending`) |
| `d13_leads.csv`, `d13_events.csv`, `d13_event_registrations.csv`, `d13_activities.csv` | Seed the D13 mock |
| `programmes.csv`, `packages_offers.csv` | D13 lookups + KB |
| `follow_up_playbook.csv`, `scoring_rules.csv` | KB / agent instructions |
| `consolidated_leads_expected.csv` | **Answer key** (match by `source_ref`) |

Expected after S2 on fresh data (20 seed records): HOT 6 · WARM 8 · COLD 2 · JUNK 1 · DUPLICATE 3. After S1 adds Nanthana: HOT 7. Event dates assume a demo before 12 Dec 2026. If later, shift `d13_events.csv` dates and `DEMO_TODAY`.

## S4. Happy-path test conversation (Thai)

**Staff (Studio playground)**
> **ครูจ๋า:** เพิ่ม lead จากบูธวันนี้ค่ะ คุณแม่ชื่อนันทนา รุ่งเรืองศรี เบอร์ 081-998-7766 ลูกสาวน้องใบเตย เกิด มี.ค. 2565 สนใจ DLTS เข้า ส.ค. ปีหน้า บ้านอยู่ปิ่นเกล้า อยากได้รถรับส่ง งบประมาณ 5 แสน
> **AI:** สรุปข้อมูลก่อนบันทึกเข้า D13 นะคะ: คุณนันทนา รุ่งเรืองศรี · 081-998-7766 · น้องใบเตย (Year 1, เข้า ส.ค. 2027) · บางพลัด · ต้องการรถรับส่ง · งบ 500,000 บาท/ปี · แหล่งที่มา: บูธ Open House — ไม่พบข้อมูลซ้ำ ยืนยันบันทึกไหมคะ?
> **ครูจ๋า:** ยืนยันค่ะ
> **AI:** บันทึกแล้วค่ะ ✅ D13-L-00109 · เกรด **HOT (90)** · แนะนำ: โทรภายใน 24 ชม. และชวน School Tour 12 ธ.ค. · เสนอรถรับส่งสายปิ่นเกล้า (OFF-BUS) — สร้างงานให้ครูจ๋าใน D13 แล้วค่ะ
> **ครูจ๋า:** ดึง lead ใหม่จาก Google Sheet ค่ะ
> **AI:** ประมวลผล 12 รายการจาก Google Sheet แล้วค่ะ: HOT 2 · WARM 5 · COLD 2 · ซ้ำ 2 (รวมเข้ากับรายการเดิมแล้ว) · ขยะ 1 — แนะนำโทรก่อน: 1) Daniel Whitaker (90) 2) คุณกิตติพงษ์ (90 – KG ครูโทรเอง) · พบครอบครัวเดียวกัน: คุณวรวุฒิ ธนากร ↔ คุณปิยะนุช ธนากร (เสนอส่วนลดพี่น้อง)
> **ครูจ๋า:** ก่อนโทรหาคุณมาลี ต้องรู้อะไรบ้าง
> **AI:** คุณมาลี จันทร์เพ็ญ (D13-L-00101) · น้องมะปราง Year 1 · HOT 95 · โทรมาแล้ว 4 ครั้ง — **ข้อกังวลหลัก: รถรับส่งไม่ผ่านซอยบ้าน (บางกรวย)** · จอง School Tour 12 ธ.ค. แล้ว · มีข้อมูลซ้ำจาก Facebook (ONL-2611-012) รวมแล้ว · แนะนำ: ยืนยันเส้นทางรถสายปิ่นเกล้า/จุดรับใกล้บ้านก่อนวันทัวร์ …

**Parent (Web SDK on the DBS page)**
> **ผู้ปกครอง:** สวัสดีค่ะ อยากทราบค่าเทอม Year 1 หลักสูตรอินเตอร์ และมีรถรับส่งแถวปิ่นเกล้าไหมคะ
> **AI:** สวัสดีค่ะ ค่าเล่าเรียน Year 1 (DLTS) ประมาณ 480,000 บาท/ปี และมีรถรับส่งสายปิ่นเกล้าค่ะ ขอทราบเพิ่มเติมนิดนึงนะคะ น้องเกิดปีไหนคะ?
> **ผู้ปกครอง:** น้องเกิดปี 2565 ค่ะ อยากให้เริ่ม ส.ค. ปีหน้า
> **AI:** น้องจะเข้า Year 1 รอบ ส.ค. 2027 พอดีค่ะ 😊 บ้านอยู่แถวปิ่นเกล้าใช่ไหมคะ และมีงบประมาณต่อปีในใจไว้ประมาณเท่าไหร่คะ (ไม่ตอบก็ได้นะคะ)
> **ผู้ปกครอง:** อยู่ปิ่นเกล้าค่ะ งบประมาณ 5.5 แสน
> **AI:** ขอบคุณค่ะ ขออนุญาตเก็บชื่อและเบอร์โทรเพื่อให้เจ้าหน้าที่ติดต่อกลับเรื่องการสมัครเรียนนะคะ ยินยอมไหมคะ?
> **ผู้ปกครอง:** ได้ค่ะ แพรวา ชัยมงคล 089-234-4455
> **AI:** ขอบคุณค่ะคุณแพรวา ขอเชิญมาเยี่ยมชมโรงเรียนนะคะ รอบ School Tour ที่ใกล้ที่สุด: **ส. 12 ธ.ค. 09:30 น.** หรือ **ส. 9 ม.ค. 09:30 น.** สะดวกรอบไหนคะ และมากี่ท่านคะ
> **ผู้ปกครอง:** 12 ธ.ค. ค่ะ มา 2 คน
> **AI:** จองเรียบร้อยค่ะ ✅ School Tour ส. 12 ธ.ค. 09:30 น. · 2 ท่าน · เลขที่ REG-0006 เจ้าหน้าที่จะโทรยืนยันอีกครั้งนะคะ
> **ผู้ปกครอง:** ขอคุยกับเจ้าหน้าที่ได้ไหมคะ
> **AI:** ได้เลยค่ะ ส่งเรื่องให้เจ้าหน้าที่แล้ว จะติดต่อกลับโดยเร็วนะคะ ช่วงเวลาที่สะดวกให้โทรคือช่วงไหนคะ?

## S5. Web SDK demo page (static)

- `demo-page/index.html` + `dbs-homepage-bg.jpg` (compressed from `source/dbs-homepage-bg.png`). The background is a **static image only**. The only interactive element is the Artemis Web SDK widget, **bottom-right** (Chat Only, DBS navy theme, "Show Agent Activity Updates" off).
- Create a Public SDK key (`pk_…`) with Allowed Origins `https://<user>.github.io` (+ `http://localhost:8080` for the backup) → Web SDK channel (Anonymous / Public-key bootstrap, Development) → Save → Testing tab → copy the generated script tag before `</body>`, replace `YOUR_PUBLIC_API_KEY`.
- Host on **GitHub Pages** (repo `dbs-demo-page`, branch `main` / root). `file://` doesn't work (null origin). Backup: `python3 -m http.server 8080` (no clash with D13 on 8013).
- The channel must start a **parent** persona (`persona = parent`).

## S6. D13 mock app: build spec

- **Repo:** separate folder/repo `d13-mock-api` (like `navacare-mock-api`). **FastAPI + SQLite + Jinja2** (or Express). Port **8013**.
- **Seed:** on start, and on `POST /api/admin/reset`, load the CSVs (`d13_leads`, `d13_events`, `d13_event_registrations`, `d13_activities`, `programmes`, `packages_offers`) into SQLite; `tasks` and `api_log` start empty.
- **Auth:** all `/api/*` except `/api/health` require `X-API-Key` = env `D13_API_KEY` → 401 otherwise. CORS open (demo).
- **IDs:** new leads `D13-L-00109…`, registrations `REG-0006…`, activities `ACT-0008…`, tasks `TSK-0001…`.
- **Duplicates search:** normalise the mobile (digits; `66` → `0`), lowercase the email → `DUPLICATE` on mobile/email; `SAME_FAMILY` on same surname (last token of `parent_name_en` or the Thai surname) + district. Return `match_reason` and `confidence`.
- **`POST /leads`:** 409 with `existing_lead_id` when the mobile exactly matches an existing lead (the agent should have searched first).
- **Registrations:** reject if `seats_left < attendees` (409). `seats_left = capacity − registered`; increment `registered` by `attendees`.
- **Endpoints:** exactly as in BRD §9.4 (15). Responses as in the SOP samples. Log every call (method, path, status, ms, `created_by`) to `api_log`.
- **UI (server-rendered, auto-refresh 5 s):** Dashboard (counts by status/grade/source, open tasks with HOT/Urgent badges, last 10 API calls) · Leads list (filters, DUPLICATE/SAME_FAMILY badges) · Lead detail (profile, score breakdown, activities, registrations) · New lead form (the manual "before" picture) · Events (capacity, registrations, check-in toggle) · Tasks · API log. Title bar "D13 – Denla Admissions (Mock)".
- **Run:** `uvicorn app:app --port 8013` → `ngrok http 8013 --url=https://<static-domain>` → set `D13_BASE_URL`. Staff open `http://localhost:8013` in a second tab.
- **Smoke test:** `curl -H "X-API-Key: $D13_API_KEY" $D13_BASE_URL/health` → `{"status":"ok"}`; `GET /leads` → 8 rows after reset.

## S7. Build order

1. **D13 mock app** (S6) → run → ngrok → env vars `D13_BASE_URL`, `D13_API_KEY`, `DEMO_TODAY`.
2. **Google Sheet** (BRD §9.3 steps 1–13) → OAuth auth profile → `gs_find_pending`, `gs_update_row`, `gs_add_lead`; test them.
3. **Agent Table** `consolidated_leads` + table tools; **KB** upload.
4. **D13 HTTP tools** (15); Run Test on `d13_get_programmes` and `d13_find_duplicates`.
5. **Lead_Qualify** first (the rubric is shared) → unit-check 5 rows against the answer key.
6. **Lead_Intake** → run S1 + S2 → compare with `consolidated_leads_expected.csv`.
7. **FollowUp** → S5.
8. **Parent_Engage** → S4 in the playground as parent.
9. **Admissions_Supervisor** → routing + ESCALATE; wire all handoffs.
10. **Web SDK channel** + `demo-page` on GitHub Pages → S4 end to end.
11. Run `QA-Test-Script.md`, then do the full demo run twice with resets in between.

Log progress in `docs/BUILD_LOG.md`.

## S8. Talk track: showing the build in Artemis (2–3 min)

1. **"One supervisor, four specialists."** Open the agent map: the Supervisor routes staff vs parents. Point out the KG guardrail and the human escalation.
2. **"Real tools, not slides."** Tools page: the D13 HTTP tools all point at one env var (`{{env.D13_BASE_URL}}`), so moving from the mock to the real D13 later is one setting. The Google Sheets connector is a built-in action, with no code.
3. **"One golden record."** Agent Table `consolidated_leads`: every lead from Sheet + D13, deduped, with household links and score breakdown. This is the "consolidated lead" box in Denla's own flow diagram.
4. **"Explainable scoring."** Show a lead's `score_breakdown` (R1–R6). Kru Ja can see *why* a lead is HOT.
5. **"Human in the loop."** Follow-up drafts are approved by Kru Ja, and escalations land in the Inbox. The AI never messages parents on its own.
6. **"Embeddable anywhere."** The same agents behind the widget on the DBS page; LINE OA is a later channel switch.
