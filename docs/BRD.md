# Denla British School — AI Lead Qualification Demo
### BRD / Functional Design (light) · Kore.ai Agent Platform v2 (Artemis: Arch · ABL · Studio)

| | |
|---|---|
| Client | Denla British School (DBS) / Denla School Group — Rama 5 campus (KG + DLTS) |
| Prepared by / for | Gulf Edge presales — for Asadang Kanjanakul's review |
| Version / date | v0.5 draft · 1 Dec 2026 (v0.5: parent page = static DBS background image + Web SDK widget only; no clickable hero links) |
| Purpose | Design review of the demo, not a delivery spec. Short FRs, brief acceptance checks |

**Sources used**

| # | Notion page | Role |
|---|---|---|
| 1 | **Denla's AI for Lead Qualification** (Internal Knowledge Base 📖): https://app.notion.com/p/4281cd38060980579981fd9a4854a8d9. Flow image + `Lead_Qualification_PoC_v1.0.drawio` | **Primary spec** (current vs proposed state, AI use cases, assumptions) |
| 2 | **Denla Discovery Meeting** (Meeting 📅, 26 Nov 2026): https://app.notion.com/p/4251cd38060980d5bfb1c4ef269a5a60 | Context and pain points |
| 3 | *(supporting)* "รายงานพบบุคคลภายนอก – Denla British School – 26 พฤศจิกายน 2569": https://app.notion.com/p/4241cd380609812cb63bf0eb014fdd1b | Volumes and PDPA concern only. Cited as [R] |

> **Labels:** **[Spec]** = requirement page · **[MN]** = meeting notes · **[R]** = 26-Nov report · **[DA]** = *demo assumption*. **All data and values in this demo are mock** (leads, fees, seats, offers, scoring weights) by decision for this stage.

---

## 1. Background & objectives

**Today [Spec][MN]:**
- **Online leads** come from Marketing as a list (name, mobile no.) in a **Google Sheet**. Marketing sends it weekly or monthly, and leads repeat across rounds.
- **Offline leads** come from Kru Ja at onsite events and are keyed into **D13** (the school's Java/SQL system) by hand.
- Kru Ja qualifies the lead → Good Lead → reaches out to the parent → proposes the next event (School Tour / Open House / Event) and follows up → Admission.
- **Pain points:**
  - Junk and duplicate leads: the same parent across channels and rounds, and Facebook display names [MN][R].
  - "Outside BKK" leads are usually not interested.
  - 1–2 h a day of follow-up calls, plus about 1 h of manual key-in (e.g., morning tour → afternoon key-in).
  - No view of what blocks a parent. Example: 4 calls, and the school-bus issue was never noticed [R].
  - Each campus works separately.
- Volume: about 300 leads/month and about 100 leads/day to manage [R]. Online good-lead rate is about 40% vs about 90% offline [MN].

**Demo objectives**

| # | Objective | Spec link |
|---|---|---|
| O1 | Show AI **auto key-in** of offline leads into D13, and of tour registration/attendance | Spec: "AI auto key-in" boxes |
| O2 | **Consolidate** Sheet + D13 leads into one place and **remove duplicates** (same lead across channels, same family) | Spec: consolidate / filter duplicate |
| O3 | **Score and prioritise** leads, recommend **programme/package** (DLTS, KG, school bus…) and **next action** (School Tour…) | Spec: prioritise / package |
| O4 | Help Kru Ja with **lead info enquiry + FAQ**, and reach out to the parent to collect missing info (budget, grade) | Spec |
| O5 | **Suggest follow-up** messages (round 1, round 2, after event, no-show) | Spec + MN |
| O6 *(stretch)* | Simple **executive pipeline summary** | Spec: "AI for executives" band |

---

## 2. Scope

| In scope (demo) | Out of scope |
|---|---|
| Rama 5 only: **DLTS (international) + KG** [Spec assumption 4] | DBS campus and the cross-campus "future state" |
| Google Sheet = *mocked* online-lead record [Spec assumption 2] | Real Marketing/HubSpot/Facebook feeds |
| D13 = *mocked* web app + REST API on localhost via ngrok [Spec assumption 1] | Real D13 integration (needs Denla IT [R]) |
| Consolidated lead store = **Artemis Agent Table** [Spec assumption 3] | iSAM, OpenApply integration |
| **Parent channel: Kore.ai Web SDK widget** embedded in an HTML demo page styled with a DBS homepage screenshot (§9.7). Staff (Kru Ja) use Studio playground / Web SDK secure preview. Thai + English | **LINE OA** (future phase), voice / booth audio capture (shown as future option only) |
| **Staff notifications: D13 Tasks / dashboard** + Artemis human-handoff **Inbox** (ESCALATE) | **Outlook email alerts** (phase 2, needs IT to set up Entra ID, §9.8) · Teams / LINE notifications (future) |
| Rule-based scoring + LLM reasoning, Thai-language replies | Full exec dashboard/BI (stretch only: chat summary) |
| Mock data only (synthetic, no real PII) | Payments, application forms, admission testing |

---

## 3. Personas / actors

| Actor | Who | Uses the demo to… |
|---|---|---|
| **Kru Ja (ครูจ๋า)** | Admissions/Enrollment, KG + DLTS Rama 5 [MN] | Key in offline leads by chat, process new online leads, get call briefs, drafts and follow-up lists |
| **Parent – DLTS** | Thai or expat parent (e.g., คุณแพรวา / Mr. Tom Bradley) [DA] | Ask about fees/bus, give qualifying info, book a School Tour via the **Web SDK widget on the DBS demo page** |
| **Marketing** | Puts online leads in the Google Sheet | No change. Keeps filling the Sheet |
| **K'Aom / Dr. Ohm (exec)** | Sponsor / CEO [MN] | *(stretch)* Asks for a pipeline summary |
| **Systems** | Google Sheet, D13 mock, Agent Table `consolidated_leads`, Artemis Inbox | |

**Guardrail [R][MN]:** Denla is *not* ready for a bot to answer **KG (Thai programme)** parents directly (PDPA/trust), and parent chat is wanted on **DLTS only**. So **KG leads are handled staff-side only**: AI drafts, Kru Ja sends. DLTS leads may chat with the parent-facing agent.

---

## 4. Agent design (high level)

**✅ DECIDED (Asadang, 1 Dec 2026): 1 Supervisor + 4 specialists, in one Artemis project.**

```
Parent (DLTS) --Web SDK widget on DBS demo page--+
Kru Ja (staff) --Studio playground--------------+-->  [ Admissions_Supervisor ]
                                                 routes by role + intent, Thai-first,
                                                 ESCALATE -> human (Inbox)
                    +---------------+-------------+---------------+
                    v               v             v               v
           Lead_Intake_Agent  Lead_Qualify_Agent  Parent_Engage_Agent  FollowUp_Agent
           key-in, sheet sync score, prioritise,  DLTS parents: FAQ,   round 1/2, post-event,
           dedupe, consolidate offer, call brief  collect info, book   no-show drafts, log

  Shared: D13 mock API (HTTP tools) | Google Sheet (Action tools)
          Agent Table consolidated_leads (Table tools) | KB: FAQ / fees / offers / playbook
          Staff alerts: D13 POST /tasks (dashboard) + ESCALATE -> Artemis Inbox
```

| Agent | Role | Main tools |
|---|---|---|
| **Admissions_Supervisor** | Single entry point. Staff persona → staff agents. Parent persona → Parent_Engage (DLTS only). Handles "talk to staff" with **ESCALATE** | handoff rules, `escalate` |
| **Lead_Intake_Agent** | (a) Turns Kru Ja's free-text booth/tour notes into a D13 lead (**auto key-in**). (b) Pulls `Pending` rows from the Sheet. (c) Normalises, **dedupes**, links households, writes the golden record to the Agent Table and writes status back to the Sheet | D13 `POST /leads`, `POST /leads/duplicates/search`; GSheet Find Rows / Update Row; Table insert/query/update |
| **Lead_Qualify_Agent** | Applies the scoring rubric (§6), grades HOT/WARM/COLD, recommends programme + offers + next action. Answers "lead info enquiry" (call brief) and staff FAQ | Table query/update; D13 `GET /leads/{id}`, `/activities`, `/programmes`, `/offers`; KB |
| **Parent_Engage_Agent** | Parent-facing, **DLTS only**. Answers FAQ (fees, bus, EAL), collects year group, start date, budget and area, scores live, offers tour slots, registers in D13, appends the lead to the Sheet, alerts Kru Ja on HOT | KB; D13 `GET /events`, `POST /events/{id}/registrations`, `POST /tasks`; GSheet Add Row; Table insert |
| **FollowUp_Agent** | Lists leads due for follow-up (no-show, post-tour, no reply) and drafts Thai messages from the playbook for Kru Ja to approve/send. Logs activity. Records tour check-in (**auto key-in**) | D13 `GET /registrations`, `PATCH /registrations/{id}`, `POST /leads/{id}/activities`, `POST /tasks`; Table update |

---

## 5. Demo storyline (≈15–20 min)

| # | Scene | Actor → Agent | What the audience sees |
|---|---|---|---|
| S1 | **Offline auto key-in** | Kru Ja → Intake | Kru Ja pastes a booth note in Thai. AI extracts the fields, asks to confirm, creates `D13-L-0011x`, flags *"same family as …"* if any. **D13 screen refreshes live.** |
| S2 | **Process online leads** | Kru Ja → Intake → Qualify | "ดึง lead ใหม่จาก Google Sheet". 12 Sheet rows, consolidated with the 8 D13 records → **1 junk, 3 duplicates (one cross-channel with D13, one across marketing rounds, one keyed twice in D13), 1 same-family, 1 out-of-area**. Ranked HOT/WARM/COLD table. Sheet `ai_*` columns fill in live. |
| S3 | **Call brief / lead enquiry** | Kru Ja → Qualify | "ก่อนโทรหาคุณมาลี ต้องรู้อะไรบ้าง". History (3 calls, bus concern), score breakdown, suggested offer **school bus route**, talking points, next action. *(Fixes the "4 calls, nobody knew it was the bus" pain [R].)* |
| S4 | **Parent chat (DLTS)** | Parent → Supervisor → Parent_Engage | On the **DBS demo page** (widget bottom-right), the parent asks about fees and bus. AI answers from the KB, asks year group/start/budget/area, offers the **School Tour 12 Dec**, registers it. A **HOT-lead task pops up on the D13 dashboard** (shown live in a second tab). Parent types "ขอคุยกับเจ้าหน้าที่" → **ESCALATE** → item in the Artemis Inbox + urgent D13 task. |
| S5 | **Follow-up after event** | Kru Ja → FollowUp | "ใครไม่มา school tour วันเสาร์ที่แล้ว". Sarah Kim + คุณอนันต์ (no-show) get FU-4 re-invite drafts in Thai/English. Kru Ja approves → activity logged in D13. Kru Ja checks in a walk-in → attendance auto-recorded. |
| S6 *(stretch)* | **Exec summary** | Exec → Qualify | "สรุป pipeline สัปดาห์นี้": counts by grade/source/programme, duplicates removed, hours saved (estimate). |

**Sample utterances (Thai)**

- S1 Kru Ja: *"เพิ่ม lead จากบูธวันนี้ค่ะ คุณแม่ชื่อนันทนา รุ่งเรืองศรี เบอร์ 081-998-7766 ลูกสาวน้องใบเตย เกิด มี.ค. 2565 สนใจ DLTS เข้า ส.ค. ปีหน้า บ้านอยู่ปิ่นเกล้า อยากได้รถรับส่ง งบประมาณ 5 แสน"*
  → AI: *"สรุปข้อมูลก่อนบันทึกเข้า D13 นะคะ: ผู้ปกครอง คุณนันทนา รุ่งเรืองศรี · 081-998-7766 · น้องใบเตย (Year 1, เข้า ส.ค. 2027) · บางพลัด · ต้องการรถรับส่ง · งบ 500,000 บาท/ปี — ไม่พบข้อมูลซ้ำ ยืนยันบันทึกไหมคะ?"*
- S2 AI summary: *"ประมวลผล 12 รายการจาก Google Sheet แล้วค่ะ: HOT 2 · WARM 5 · COLD 2 · ซ้ำ 2 (รวมเข้ากับรายการเดิมแล้ว) · ขยะ 1. แนะนำโทรก่อน: 1) Daniel Whitaker (90) 2) คุณกิตติพงษ์ (90 – KG ให้ครูโทรเอง)"*
- S4 Parent: *"สวัสดีค่ะ อยากทราบค่าเทอม Year 1 หลักสูตรอินเตอร์ และมีรถรับส่งแถวปิ่นเกล้าไหมคะ"*
  → AI: *"สวัสดีค่ะ ค่าเล่าเรียน Year 1 (DLTS) ประมาณ 480,000 บาท/ปี* *และมีรถรับส่งสายปิ่นเกล้าค่ะ ขอทราบเพิ่มเติมนิดนึงนะคะ น้องเกิดปีไหน และวางแผนเข้าเรียนเมื่อไหร่คะ?"*
- S5 AI draft (FU-4): *"คุณ Sarah คะ เสียดายที่วันที่ 28 พ.ย. ไม่ได้พบกันค่ะ ครูจ๋าเปิดรอบใหม่ให้ วันที่ 12 ธ.ค. หรือ 9 ม.ค. สะดวกรอบไหนคะ หากมีเรื่องรถรับส่งจากราชพฤกษ์ที่กังวล ครูยินดีช่วยดูให้ค่ะ"*

---

## 6. Lead qualification rules (rubric) [DA, aligned to MN/Spec]

**Pre-filters (run first)**
- **Junk:** invalid mobile (after normalising +66→0, it must be 10 digits starting 06/08/09) or test/placeholder name/email → `JUNK`.
- **Duplicate:** same normalised mobile **or** same email as an existing lead (any channel or round) → `DUPLICATE`, merged into the primary record. Offline/D13 record wins.
- **Same family:** same surname + district, or the message names a sibling → shared `household_id`, separate child lead, +5 bonus, offer `OFF-SIB`.

**Score (0–100)**

| Rule | Criterion | Points |
|---|---|---|
| R1 | Location: Rama 5 catchment (Nonthaburi; Bang Phlat, Bang Sue, Taling Chan, Bangkok Noi, Chatuchak) 20 · other BKK 10 · outside BKK 0 + `OUT_OF_AREA` | 0–20 |
| R2 | Programme/age fit: year group matches DOB and ≥5 seats 20 · <5 seats 10 (`WAITLIST_RISK`) · unknown 0 | 0–20 |
| R3 | Intake timing: ≤9 months 20 · 9–24 months 10 (`OFF-EARLY` for KG) · unknown 0 | 0–20 |
| R4 | Budget vs tuition: ≥ fee 15 · within 15% 8 · not stated 5 · lower 0 | 0–15 |
| R5 | Engagement: attended tour/OH 15 · registered / asked for a visit 10 · specific question 5 | 0–15 |
| R6 | Source: offline 10 · online complete 5 · online incomplete 0 | 0–10 |

**Grades → actions:** **HOT ≥80** → Kru Ja calls within 24 h, invite School Tour, notify · **WARM 50–79** → AI nurture + Open House/Event invite, call within 3 days · **COLD <50 or OUT_OF_AREA** → monthly newsletter, no call.
On the mock data this gives: HOT 6 · WARM 8 · COLD 2 · JUNK 1 · DUPLICATE 3 (see `consolidated_leads_expected.csv`).

---

## 7. Functional requirements

| ID | Requirement | Acceptance (brief) |
|---|---|---|
| **FR-01** | Supervisor finds the persona (staff vs parent) and routes to the right specialist. Thai by default, switches to English if the user writes English | Staff phrase → staff agent; parent DLTS question → Parent_Engage; English input → English reply |
| **FR-02** | **Auto key-in (offline):** extract lead fields from Kru Ja's free text, confirm, `POST` to D13 | Record shows in the D13 UI with all fields stated; no write before "ยืนยัน" |
| **FR-03** | **Sheet sync:** read rows with `ai_status = Pending`, process them, and write back `ai_status/ai_lead_id/ai_grade/ai_score/ai_note/ai_processed_at` | 12 demo rows → all are `Processed/Duplicate/Junk`; re-running adds no new records (idempotent) |
| **FR-04** | **Dedupe & household:** apply the pre-filters across Sheet + D13 + Agent Table | Finds the 3 duplicates and 1 same-family link in the data set; shows the match reason |
| **FR-05** | **Consolidated lead store:** one golden record per child lead in Agent Table `consolidated_leads`, with source refs | Kru Ja can ask "lead DEN-L-0001" and get Sheet + D13 refs |
| **FR-06** | **Scoring & grade** per §6, with a breakdown | Breakdown shown (R1…R6); matches the expected CSV ±5 |
| **FR-07** | **Recommendation:** programme/year group, offers (bus, sibling, early booking, EAL, trial) and next action | Each HOT/WARM lead has ≥1 next action; offers come only from the offers list |
| **FR-08** | **Call brief / lead enquiry:** history, open concerns, talking points | Brief for Malee mentions the school-bus concern from the activity log |
| **FR-09** | **FAQ** on programmes, fees, bus and events from the KB (staff + DLTS parents) | Answers cite KB values; unknown → "ขอให้เจ้าหน้าที่ติดต่อกลับ" (no guessing) |
| **FR-10** | **Parent info collection (DLTS only):** child DOB/year group, start date, budget, area, contact + PDPA consent line | Missing slots asked one at a time; consent captured before saving |
| **FR-11** | **Event booking:** offer open School Tour/Open House slots and register in D13 | Registration visible in D13; seat count drops |
| **FR-12** | **Attendance auto key-in:** mark attended/no-show and walk-ins | `PATCH` updates D13; score R5 updates |
| **FR-13** | **Follow-up suggestions:** due lists + drafted messages per playbook FU-1…FU-6 | No-show list = Sarah Kim, คุณอนันต์; drafts in Thai; sent only after Kru Ja approves; activity logged |
| **FR-14** | **KG guardrail:** no direct bot conversation with KG parents; KG = staff-assisted drafts only | Parent asks about KG → polite handover/contact capture; flag `STAFF_ASSISTED_ONLY` |
| **FR-15** | **Handoff to admissions staff:** HOT lead or "ขอคุยกับเจ้าหน้าที่" → ESCALATE (Artemis Inbox item with context) + urgent D13 task for Kru Ja | Inbox item has a summary, lead_id, grade, requested time |
| **FR-16** | **Notifications (demo):** D13 **Tasks + dashboard** only, for new HOT lead (batch → one summary task), handoff request (Urgent), tour booked, no-show. Email alerts are phase 2 (§9.8) | Task appears on the D13 dashboard within one auto-refresh (≤5 s) with lead_id, grade, next action |
| **FR-17** *(stretch)* | **Exec summary** in chat: counts by grade, source, programme; duplicates removed | Numbers match the Agent Table counts |
| **FR-18** | **Parent demo page:** a static HTML page whose DBS homepage screenshot is a **non-interactive background image**. The hero links (Book a School Tour / Register to Open Day / Join Baby Dragons Playgroup) are part of the picture and do nothing. The **only interactive element is the Artemis Web SDK chat widget, bottom-right**. It shows the widget can be embedded on Denla's website. Hosted on GitHub Pages | Page loads from the allowed origin; background shows full-screen; chat widget opens bottom-right and the parent conversation (S4) works end to end |

---

## 8. Non-functional / demo constraints

- **Language:** Thai-first replies, polite female admin tone (ค่ะ). English for expat parents. Dev docs in English.
- **Data:** all mock data (leads, fees, seats, offers, scoring). No real parent data in Sheet, D13 or Tables.
- **PDPA:** consent line before saving parent data. Phone/email masked in summaries to exec. Agent Table columns can be marked *Sensitive* in production. For the demo, phone is left unmarked so it can be matched, because sensitive columns are redacted in queries (see docs).
- **Human in the loop:** AI never sends outbound messages to parents on its own (drafts only). Writes to D13 are confirmed.
- **Reliability:** each scene finishes in under about 10 s per tool call. `POST /api/admin/reset` restores the demo data between runs. Keep a screen-recorded backup.
- **Runtime:** D13 mock runs on Asadang's Mac at `localhost:8013` and is **exposed through ngrok** so Artemis (cloud) can reach it (§9.4). The parent demo page is a static site on **GitHub Pages** and needs no local server (§9.7).
- **Security (demo-grade):** D13 API key in header `X-API-Key` stored as an Artemis secret (`{{secrets.D13_API_KEY}}`).

---

## 9. Integrations

### 9.1 What the Artemis docs confirm vs what is inferred

| Topic | Status | Source |
|---|---|---|
| Google Sheets is a pre-built **Action** integration (Add Row, Find Rows, Update Row, Get All Rows, Custom API Call, …) plus triggers (New Row Added, New/Updated Row, up to 3-min delay) | **Confirmed** | https://docs.kore.ai/agent-platform/integrations/enterprise-systems/google-sheets |
| Auth = **OAuth 2.0 only** (Preconfigured mode). Needs a GCP project with **Sheets API + Drive API** enabled and an OAuth client with the Studio callback URL. Scopes: `spreadsheets`, `drive.readonly`, `drive` | **Confirmed** | same page |
| Action tools: Tools > New Tool > Action > Google Sheets → choose action + auth profile → assign to agent | **Confirmed** | https://docs.kore.ai/agent-platform/tools/actions |
| Google OAuth app in *Testing* status → only test users; refresh tokens expire after 7 days | **Confirmed (Gmail page)**. Assumed to apply to Sheets too | https://docs.kore.ai/agent-platform/integrations/enterprise-systems/gmail-integrations |
| **Service account** auth for the Sheets action | **Not documented** → not used. Fallback: an HTTP tool calling a Google Apps Script web app [inferred] | — |
| HTTP tools (endpoint, method, headers with `{{secrets.X}}`, query params, body, Import from cURL) | **Confirmed** | https://docs.kore.ai/agent-platform/tools/http · https://docs.kore.ai/agent-platform/abl/reference/tools |
| **Agent Tables** + Table tools (scope project/end_user/session; ops get/query/count/insert/update/delete/upsert; SQL templates filter only on **indexed** columns; max 50 rows per read; *Sensitive* columns redacted). Records added in Studio (no CSV import documented) | **Confirmed** | https://docs.kore.ai/agent-platform/agent-tables |
| Supervisor / HANDOFF / ESCALATE (Inbox task with `context_for_human`) | **Confirmed** | https://docs.kore.ai/agent-platform/orchestrate · https://docs.kore.ai/agent-platform/abl/reference/multi-agent-and-supervisor · https://docs.kore.ai/agent-platform/escalate |
| **Web SDK channel**: Public SDK key `pk_*` (Deployments > API Keys > SDK Keys) with Allowed Origins; channel at Deployments > Channels > SDK > Web SDK; *Anonymous / Public-key bootstrap* mode; widget mode Chat Only; launcher position set via Theme; Testing tab gives the **generated script-tag embed** (only `YOUR_PUBLIC_API_KEY` to replace) or npm `@koreai/artemis-web-sdk` → `AgentWidget.init()`; **opening a local HTML file (`file://`) gives a `null` origin and is rejected; the page must be served over HTTP/HTTPS from an allowed origin**; secure preview link valid 7 days | **Confirmed** | https://docs.kore.ai/agent-platform/channels/web-sdk-channel · https://docs.kore.ai/agent-platform/sdk/overview |
| Exact tag/attribute names in the embed snippet | **Not shown on the docs page** → take the real snippet from the channel's Testing tab | inferred |
| Microsoft Outlook action (**Send Email**, Entra ID app registration, delegated `Mail.Send`) | Confirmed. **Phase 2 only** (§9.8) | https://docs.kore.ai/agent-platform/integrations/enterprise-systems/microsoft-outlook |
| Adding `null` or `file://` to Allowed Origins as a workaround | **Not supported by the docs**: they say a local file is rejected and to use an HTTP server. Don't rely on it | https://docs.kore.ai/agent-platform/channels/web-sdk-channel |
| LINE OA channel (future phase only) | Confirmed | https://docs.kore.ai/agent-platform/channels/line |
| Find Rows returns the sheet row number needed by Update Row | **Not confirmed** → we add a `sheet_row` column (see below). Check in the tool test panel | inferred |

### 9.2 Google Sheet — structure

**Spreadsheet:** `DBS_LeadQual_Demo` · **Tab:** `Online_Leads` (header in row 1). Seed from `data/gsheet_online_leads.csv`.

| Col | Header (exact) | Filled by | Example |
|---|---|---|---|
| A | `sheet_row` | seed / formula | 2 |
| B | `lead_ref` | Marketing | ONL-2611-001 |
| C | `submitted_at` | Marketing | 2026-11-20 09:12 |
| D | `source_channel` | Marketing | Facebook Lead Ad / Website Form / LINE OA / Google Ads / AI Chat (Web) |
| E | `campaign` | Marketing | OH-DLTS-JAN27 |
| F | `marketing_round` | Marketing | R1-W47 |
| G | `parent_name` | Marketing | สุภาวดี ศรีสุข |
| H | `mobile_no` | Marketing | 081-234-5671 |
| I | `email` | Marketing | |
| J | `line_id` | Marketing | |
| K | `child_name` | Marketing | น้องภูมิ |
| L | `child_dob` | Marketing | 2022-03-14 |
| M | `interested_programme` | Marketing | DLTS / KG |
| N | `interested_year_group` | Marketing | Year 1 |
| O | `preferred_start` | Marketing | 2027-08 |
| P | `district` | Marketing | Bang Kruai |
| Q | `province` | Marketing | Nonthaburi |
| R | `budget_per_year_thb` | Marketing | 600000 |
| S | `message` | Marketing | free text |
| T | `ai_status` | **AI** | Pending → Processed / Duplicate / Junk |
| U | `ai_lead_id` | **AI** | DEN-L-0009 |
| V | `ai_grade` | **AI** | HOT/WARM/COLD/JUNK/DUPLICATE |
| W | `ai_score` | **AI** | 75 |
| X | `ai_note` | **AI** | "Duplicate of DEN-L-0001 (same mobile)" |
| Y | `ai_processed_at` | **AI** | 2026-12-01 14:05 |

**Artemis tools for the Sheet:** `gs_find_pending` (Find Rows: column `ai_status`, value `Pending`, `numberOfRows` 50, `headerRow` 1, `useHeaderNames` true) · `gs_update_row` (Update Row: `row_id` = `sheet_row`, `first_row_headers` true) · `gs_add_lead` (Add Row, for leads captured by the parent chat).

### 9.3 Google Sheet — prerequisite setup (step by step)

1. **Google account.** Use one demo Google account (e.g., a Gulf Edge demo Gmail/Workspace user). This account will own the sheet *and* authorise Artemis.
2. **Create the spreadsheet.** In Google Drive, choose New → Google Sheets and name it `DBS_LeadQual_Demo`. Rename the first tab to `Online_Leads`.
3. **Load the seed data.** Choose File → Import → Upload `data/gsheet_online_leads.csv` → *Replace current sheet*, separator *Comma*, and untick "convert text to numbers/dates" so phone numbers keep their leading 0. Check that row 1 has the 25 headers exactly as in §9.2.
4. **Tidy up.** Freeze row 1. Format column H as **Plain text**. Add data validation on T (`Pending, Processed, Duplicate, Junk`). Optional: conditional colour on V (HOT red / WARM amber / COLD grey).
5. **Row number helper.** `sheet_row` is pre-filled for the seed rows. For rows added later, either have the agent write the next number or put `=ROW()` in column A. *Check in the tool test that Update Row targets the right row.*
6. **Sharing.** Keep the owner = the OAuth account. If another account owns the file, share it **Editor** to the OAuth account. No public link is needed.
7. **Google Cloud project.** At https://console.cloud.google.com, create a project → `denla-leadqual-demo`.
8. **Enable APIs.** In APIs & Services → Library, enable **Google Sheets API** and **Google Drive API**.
9. **OAuth consent screen** (Google Auth Platform):
   - User type: *External*, or *Internal* if on Workspace.
   - App name, support email.
   - Scopes: `.../auth/spreadsheets`, `.../auth/drive.readonly`, `.../auth/drive`.
   - Add the demo account as a **Test user**.
   - ⚠️ In Testing mode, refresh tokens expire after **7 days**, so re-authorise within 7 days of demo day, or publish the app.
10. **OAuth client.** In Credentials → Create credentials → OAuth client ID → **Web application**. Leave the redirect URI empty for now (step 11 gives it). Copy the **Client ID / Client Secret**.
11. **Artemis auth profile.**
    - Go to Integrations → Google Sheets → **Connect** → Project Auth Profiles → New Profile → Integration Profile → Google Sheets → Continue.
    - Choose OAuth 2.0 with **Preconfigured** usage mode.
    - Paste the Client ID and Secret.
    - **Copy the callback URL** shown there into the GCP OAuth client's *Authorized redirect URIs* and save it.
    - Back in Artemis, select **Create Profile → Authorize** and sign in with the demo account.
12. **Create the action tools.** Go to Tools → New Tool → Action → Google Sheets → pick the action + auth profile → select spreadsheet `DBS_LeadQual_Demo` / sheet `Online_Leads` → set the defaults from §9.2 → Create Tool. Repeat for each of the three tools.
13. **Test.** Use the tool test panel: Find Rows `Pending` → 12 rows. Update Row on a copy row → `ai_status` changes. Then attach the tools to Lead_Intake_Agent (and `gs_add_lead` to Parent_Engage_Agent).
14. **Reset before each demo run.** Re-import the CSV (step 3), or run `Clear Sheet` + `Add Multiple Rows`.

*Fallback if OAuth is blocked:* a Google Apps Script bound to the sheet, deployed as a web app (doGet/doPost with a shared key), called through an **HTTP tool**. This is inferred (not an Artemis-documented path).

### 9.4 D13 System — mocked web app

**What D13 is [MN][R]:** the school's existing Java/SQL system where Kru Ja **keys in leads by hand** (offline leads, and tour attendance afterwards). Each campus has its own database. For the demo it is a **mock web app + REST API** [Spec assumption 1] that plays the "school system of record". It also serves the lookups (programmes, events, offers) so there is one source for them.

**Stack / run (✅ decided: localhost:8013 + ngrok):**
- Same approach as `navacare-mock-api`: small Node/Express *or* FastAPI app with SQLite and server-rendered pages, on **`localhost:8013`**. Seeded from `data/d13_*.csv`, `programmes.csv` and `packages_offers.csv`.
- **Why ngrok:** Artemis runs in the cloud and cannot reach `localhost` on the Mac. ngrok gives D13's API a public https URL.
- **D13 web UI:** open `http://localhost:8013` in a **second browser tab** during the demo (no ngrok needed to view it), so the audience sees records and tasks appear live.
- Auth: header `X-API-Key: {{secrets.D13_API_KEY}}`.

**ngrok setup (one time, then one command per demo)**
1. Install: `brew install ngrok` (or download from ngrok.com) and create a free ngrok account.
2. Authtoken: copy it from the ngrok dashboard → `ngrok config add-authtoken <token>`.
3. *(Recommended)* Claim the free **static dev domain** in the dashboard (Domains), so the URL stays the same between sessions. Without it, the free URL **changes every time ngrok restarts**, and you must update Artemis each time.
4. Start D13, then run `ngrok http 8013` (or `ngrok http 8013 --url=https://<your-static-domain>`). Copy the `https://…` forwarding URL.
5. In Artemis, go to Project → Settings → **Environment Variables** and set `D13_BASE_URL = https://<ngrok-domain>/api`. Build every D13 HTTP tool as `{{env.D13_BASE_URL}}/leads…`. Changing the URL is then one edit, and it applies to **new sessions only**, so start a fresh chat after changing it (confirmed: https://docs.kore.ai/agent-platform/deployment, https://docs.kore.ai/agent-platform/faq).
6. Headers on every D13 tool: `X-API-Key: {{secrets.D13_API_KEY}}` and `ngrok-skip-browser-warning: true`. The second header is harmless and skips ngrok's free-plan browser warning page, which mainly affects browser traffic.
7. Check: `curl -H "X-API-Key: …" https://<ngrok-domain>/api/health` → `{"status":"ok"}`, then use **Run Test** on one HTTP tool in Artemis. Keep the ngrok terminal open during the demo; its inspector at `http://127.0.0.1:4040` shows each call from Artemis.

**Screens**

| Page | Purpose in demo |
|---|---|
| **Dashboard** | Leads by status/grade/source, today's tasks for Kru Ja, recent API activity ("AI just created D13-L-00109"). Auto-refresh every 5 s |
| **Leads list** | Filter by programme / status / grade / source; badges for DUPLICATE, SAME_FAMILY |
| **Lead detail** | Parent + child info, score breakdown, linked duplicates/household, activity timeline, registrations |
| **New lead (manual form)** | The "before" picture: the manual key-in Kru Ja does today |
| **Events** | School Tour / Open House / Event list with capacity, registrations, check-in toggle |
| **Tasks** | Follow-up queue (assignee, due, priority, created by AI/human) |
| **API log** | Live list of calls from Artemis (method, path, status), handy to show "AI did it" |

**Data held (tables):** `leads`, `events`, `event_registrations`, `activities`, `tasks`, `programmes`, `offers`, `api_log`. Fields are as in the CSVs. `tasks` = `task_id, lead_id, title, assignee, due_at, priority, status, created_by`.

**REST API (base `https://<ngrok-domain>/api`)**

| # | Method | Path | Purpose / used by |
|---|---|---|---|
| 1 | GET | `/health` | Smoke test |
| 2 | GET | `/leads?q=&mobile=&email=&programme=&status=` | Search leads (Intake, Qualify) |
| 3 | GET | `/leads/{lead_id}` | Lead + activities + registrations (Qualify call brief) |
| 4 | POST | `/leads` | **Auto key-in** an offline lead (Intake) |
| 5 | PATCH | `/leads/{lead_id}` | Update status/score/grade/household/duplicate_of (Intake, Qualify) |
| 6 | POST | `/leads/duplicates/search` | Find candidate duplicates/family with a match reason (Intake) |
| 7 | GET | `/leads/{lead_id}/activities` · POST same | Read / log call, message, tour notes (Qualify, FollowUp) |
| 8 | GET | `/events?type=&programme=&status=Open` | Upcoming slots (Parent_Engage, FollowUp) |
| 9 | POST | `/events/{event_id}/registrations` | Book tour/open house (Parent_Engage, FollowUp) |
| 10 | GET | `/registrations?event_id=&attendance=` | No-show / attended lists (FollowUp) |
| 11 | PATCH | `/registrations/{registration_id}` | **Auto key-in** attendance (FollowUp) |
| 12 | POST | `/tasks` · GET `/tasks?assignee=&status=` | Notify Kru Ja / follow-up queue |
| 13 | GET | `/programmes?programme=` · GET `/offers` | Lookups: year groups, mock fees, seats, offers |
| 14 | GET | `/dashboard/summary` | *(stretch)* exec counts |
| 15 | POST | `/admin/reset` | Restore seed data between runs (not given to agents) |

**Examples**

`POST /api/leads`
```json
{
  "source": "Open House booth", "source_event_id": "EVT-2611-OH", "created_by": "ai:lead_intake",
  "parent_name": "นันทนา รุ่งเรืองศรี", "mobile_no": "081-998-7766", "email": "",
  "child_name": "น้องใบเตย", "child_dob": "2022-03-05", "programme": "DLTS", "year_group": "Year 1",
  "preferred_start": "2027-08", "district": "Bang Phlat", "province": "Bangkok",
  "budget_per_year_thb": 500000, "needs_school_bus": "Y", "notes": "อยากได้รถรับส่งสายปิ่นเกล้า"
}
```
`201 Created`
```json
{ "lead_id": "D13-L-00109", "status": "New", "created_at": "2026-12-01T14:02:11+07:00",
  "possible_duplicates": [] }
```

`POST /api/leads/duplicates/search`
```json
{ "mobile_no": "66-84-222-3344", "email": "malee.c@gmail.com", "parent_name": "Malee Chanpen", "district": "Bang Kruai" }
```
`200 OK`
```json
{ "matches": [
  { "lead_id": "D13-L-00101", "parent_name": "มาลี จันทร์เพ็ญ", "match_type": "DUPLICATE",
    "match_reason": ["mobile_norm=0842223344", "email"], "confidence": 0.98 } ] }
```

`GET /api/registrations?event_id=EVT-2611-ST28&attendance=No-show`
```json
{ "items": [
  { "registration_id": "REG-0002", "lead_id": "D13-L-00106", "parent_name": "Sarah Kim", "attendance": "No-show" },
  { "registration_id": "REG-0003", "lead_id": "D13-L-00105", "parent_name": "อนันต์ พูลสวัสดิ์", "attendance": "No-show" } ] }
```

`POST /api/events/EVT-2612-ST12/registrations`
```json
{ "lead_id": "D13-L-00109", "attendees": 2, "registered_via": "ai:parent_chat" }
```
→ `201 { "registration_id": "REG-0006", "event_id": "EVT-2612-ST12", "seats_left": 8 }`

`POST /api/tasks`
```json
{ "lead_id": "D13-L-00109", "title": "HOT lead – โทรยืนยัน School Tour 12 ธ.ค.", "assignee": "kruja",
  "due_at": "2026-12-02T12:00:00+07:00", "priority": "High", "created_by": "ai:parent_engage" }
```

Errors: `400 {error, field}` · `401` missing key · `404` unknown id · `409` exact duplicate on `POST /leads` (returns `existing_lead_id`).

**Calling it from Artemis:** create one **HTTP tool** per endpoint (Tools → New Tool → HTTP, or ABL `type: http`), with the URL `{{env.D13_BASE_URL}}/...` (= `https://<ngrok-domain>/api/...`), headers `X-API-Key: {{secrets.D13_API_KEY}}` and `ngrok-skip-browser-warning: true`, a timeout of about 10000 ms, and `{{input.x}}` params. "Import from cURL" speeds this up.

### 9.5 Artemis Agent Table — `consolidated_leads` (project scope)

Columns: `lead_id` (Auto ID/unique, indexed), `household_id` (idx), `primary_source`, `source_ref` (idx), `parent_name`, `mobile_norm` (idx), `email` (idx), `child_name`, `programme` (idx), `year_group`, `preferred_start`, `district`, `province`, `score` (number), `score_breakdown`, `grade` (idx), `status` (idx), `duplicate_of`, `flags`, `recommended_offers`, `next_action`, `assigned_to` (idx), `updated_at` (Now).
It starts **empty** and the agents fill it during S1/S2. `consolidated_leads_expected.csv` is the answer key.

### 9.6 Knowledge base (one doc, uploaded as a KB source)

FAQ (programmes, curriculum, EAL, school hours, bus routes, how to apply), mock fees from `programmes.csv`, offers from `packages_offers.csv`, and the follow-up playbook from `follow_up_playbook.csv`. All figures are mock.

### 9.7 Parent demo page — Web SDK host (spec only)

**Purpose:** show that the Kore.ai chat widget **can be embedded on Denla's website**. File: `demo-page/index.html` (to build later). Background: `source/dbs-homepage-bg.png` (DBS homepage screenshot, 2914×1508: logo, hero "Always to **GREATER THINGS**", tagline, link row). The screenshot is **static only**; its links do nothing.

| Item | Spec |
|---|---|
| Layout | Full-viewport `<body>` with the screenshot as `background-image` (`background-size: cover; background-position: center top`). No other visible content, so it looks like the live site |
| Interactivity | **None except the chat widget.** No hotspots, no clickable hero links, no starter messages. The background is a plain image |
| Chat widget | Artemis Web SDK, **bottom-right** launcher (set in channel Theme → launcher position). Widget Mode **Chat Only**. Theme close to DBS navy/white. "Show Agent Activity Updates" **off** (customer-facing) |
| Greeting | Supervisor's first message (Thai, then English): *"สวัสดีค่ะ ยินดีต้อนรับสู่ Denla 🐉 สอบถามหลักสูตร ค่าเทอม รถรับส่ง หรือจอง School Tour ได้เลยค่ะ / Hello! Ask me about programmes, fees, transport or book a School Tour."* |
| Hosting | ✅ **GitHub Pages** (decided). The page is **static front-end only**: `index.html` + background image + the Artemis Web SDK script tag (loaded from Kore's runtime). There is no server code, so GitHub Pages serves it as-is over https. Backup: `python3 -m http.server 8080` locally |
| Persona switch | The page always starts a **parent** session (e.g., the channel identifies it as parent-facing). Staff scenes run in Studio playground |

**Config values needed** (from Artemis Studio)

| Value | Where it comes from |
|---|---|
| Public SDK Key `pk_…` (dev key) | Deployments > API Keys > SDK Keys → create "DBS Demo Page – Dev". Allowed Origins = the static-host origin, e.g. `https://<user>.github.io` or `https://<site>.netlify.app` (+ `http://localhost:8080` only if fallback C is used) |
| Web SDK channel (Display Name "DBS Parent Widget – Dev") | Deployments > Channels > SDK > Web SDK > New connection. Environment = Development / working copy. Auth = **Anonymous / Public-key bootstrap**. Select the pk key |
| `project-id`, runtime `endpoint`, `channel-id` | Already inside the **generated embed code** (channel → Testing tab → Add to your site → Script tag) |
| Allowed Origins on the channel | Same origins as the key |

**Embed (pattern):** paste the generated script tag right before `</body>` and replace only the key placeholder:

```html
<!-- demo-page/index.html (spec) -->
<!DOCTYPE html>
<html lang="th">
<head><meta charset="utf-8"><title>Denla British School</title></head>
<body style="margin:0;height:100vh;background:url('dbs-homepage-bg.jpg') center top/cover no-repeat;">
  <!-- No other content or links: the background is a static screenshot. -->

  <!-- PASTE the Artemis-generated Web SDK script tag here (Testing tab). It already contains
       project-id, endpoint and channel-id; replace YOUR_PUBLIC_API_KEY with the pk_ value.
       Launcher position = bottom-right (set in the channel Theme). -->
</body>
</html>
```
npm alternative (confirmed in docs): `npm install @koreai/artemis-web-sdk` → `AgentWidget.init({ projectId, endpoint, channelId, apiKey /* pk_ */, ...position/theme })` once on load. The exact option names come from the Testing tab sample.

**Setup checklist:** create the pk key with origins → create the Web SDK channel → configure Chat Only, bottom-right launcher, theme → **Save Configuration** → Testing tab: preview link, then copy the script tag → paste into `index.html` → upload to the static host → test a new and a continued conversation.

**How to open the page during the demo (✅ decided: GitHub Pages)**

> Opening the `.html` file directly (`file://`) **won't work**: the Web SDK rejects the `null` origin and needs HTTP/HTTPS (confirmed, https://docs.kore.ai/agent-platform/channels/web-sdk-channel). The page is pure static front-end, so a static host is enough.

| Option | How | Allowed origin (on the pk key + channel) |
|---|---|---|
| **Primary: GitHub Pages** | One time, about 10 min: public repo `dbs-demo-page` → upload `index.html` + `dbs-homepage-bg.jpg` → Settings → Pages → Deploy from branch `main` / root → open `https://<user>.github.io/dbs-demo-page/` (bookmark it). Updates = commit a new file; live in about 1 min | `https://<user>.github.io` |
| Backup: local server | `python3 -m http.server 8080` in the page folder → `http://localhost:8080`. **No clash with D13:** D13 uses port 8013, this uses 8080. Different ports run side by side; only the *same* port would make the second program refuse to start (standard OS behaviour, inferred) | `http://localhost:8080` (dev key only) |
| Last resort | Studio → Web SDK channel → Testing → **Secure Preview Link** (valid 7 days, confirmed). No DBS background | — |

*Tips:* compress the 4.4 MB PNG to a ~400–600 KB JPG. A public `pk_` key on a public page is fine by design (docs) when Allowed Origins are restricted. The repo holds only the static page and mock content.

### 9.8 Future / phase 2: Outlook email alerts (out of demo scope)

Removed from the demo because it needs IT to set up a Microsoft Entra ID app. For later:
- **Confirmed:** Artemis has a Microsoft Outlook action integration with **Send Email** (recipients, cc/bcc, subject, bodyFormat, body, attachments). Auth is delegated OAuth 2.0, app-only service principal, or client credentials. https://docs.kore.ai/agent-platform/integrations/enterprise-systems/microsoft-outlook
- **Setup outline:** Entra app registration (single tenant) → client secret → Graph delegated `Mail.Send`, `offline_access` (admin consent if the tenant requires it) → Artemis auth profile (Integrations → Microsoft Outlook) with the callback URL as a Web redirect URI → action tool `notify_staff_email` with a locked recipient.
- **Planned triggers:** E1 new HOT lead (batch digest) · E2 handoff request (urgent) · E3 tour booked · E4 no-show digest, with subject `[DBS Lead · {type}] {parent} – {programme} {year} – {grade} {score}`. They mirror the D13 tasks in FR-16, so switching on email later is a tool swap, not a redesign.

---

## 10. Mock dataset (files in `data/`)

| File | Rows | What it is |
|---|---|---|
| `gsheet_online_leads.csv` | 12 | Online leads for the Sheet: 1 junk, 2 duplicates (cross-round, cross-channel), 1 same family, 1 out-of-area, 1 Facebook name, 1 long horizon |
| `d13_leads.csv` | 8 | Offline leads in D13 (booth, open house, walk-in); 1 keyed twice by two staff |
| `d13_events.csv` | 8 | Past + upcoming School Tours / Open Houses / Christmas Fair |
| `d13_event_registrations.csv` | 5 | 1 attended, 2 no-show, 2 upcoming |
| `d13_activities.csv` | 7 | Call/tour history (incl. Malee's 3 calls about the bus) |
| `programmes.csv` | 12 | KG Pre-K–K3, DLTS Nursery–Year 6, DOB ranges, mock fees, seats |
| `packages_offers.csv` | 6 | Bus, early booking (from MN), sibling/OH waiver/EAL/trial [DA] |
| `scoring_rules.csv` | 12 | The rubric in §6 |
| `follow_up_playbook.csv` | 6 | FU-1…FU-6 with Thai/English templates |
| `consolidated_leads_expected.csv` | 20 | Expected golden records / grades after S2 (answer key) |

**Sample — online leads (Sheet)**

| lead_ref | parent | mobile | programme / year | area | trap |
|---|---|---|---|---|---|
| ONL-2611-001 | สุภาวดี ศรีสุข | 081-234-5671 | DLTS Y1 | Bang Kruai | — |
| ONL-2611-002 | Daniel Whitaker | +66 89 765 4321 | DLTS Y2 | Bang Sue | HOT expat relocation |
| ONL-2611-003 | Mommy Nook Nook | 0923456789 | KG ? | BKK | FB name, missing data |
| ONL-2611-004 | Test Test | 0000000000 | — | — | **Junk** |
| ONL-2611-005 | กิตติพงษ์ วงศ์ใหญ่ | 086-555-1203 | KG K1 | Bang Yai | HOT, KG (staff-only) |
| ONL-2611-006 | Supawadee S. | 0812345671 | DLTS | Nonthaburi | **Dup of 001** (round 2) |
| ONL-2611-007 | ณัฐชา อินทรประเสริฐ | 089-111-2233 | DLTS Y1 | Chiang Mai | **Out of area** |
| ONL-2611-008 | Aiko Tanaka | 095-888-1122 | DLTS Y2 | Bang Phlat | EAL + bus |
| ONL-2611-009 | วรวุฒิ ธนากร | 089-456-7700 | KG Pre-K | Bang Kruai | **Same family** as D13-L-00102 |
| ONL-2611-010 | Priya Sharma | 062-345-9876 | DLTS Y3 | Pak Kret | Budget below fee |
| ONL-2611-011 | ธนวัฒน์ เลิศวิริยะ | 081-777-8899 | DLTS Y1 (2028) | Bang Bua Thong | Long horizon |
| ONL-2611-012 | Malee Chanpen | 66-84-222-3344 | DLTS Y1 | Bang Kruai | **Dup of D13-L-00101** (cross-channel) |

**Sample — D13 offline leads**

| lead_id | parent | programme / year | source | status | note |
|---|---|---|---|---|---|
| D13-L-00101 | มาลี จันทร์เพ็ญ | DLTS Y1 | Open House booth | Contacted | bus concern, tour 12 Dec |
| D13-L-00102 | ปิยะนุช ธนากร | KG K2 | Open House booth | New | younger sibling |
| D13-L-00103 | James O'Connor | DLTS Y4 | Open House booth | New | mid-year Feb 2027, company-paid |
| D13-L-00104 | ศิริพร แก้วมณี | KG K1 | Walk-in tour | Tour attended | HOT |
| D13-L-00105 | อนันต์ พูลสวัสดิ์ | DLTS Y3 | Mall booth | New | tour no-show |
| D13-L-00106 | Sarah Kim | DLTS Y2 | Open House booth | Tour registered | tour no-show, bus |
| D13-L-00107 | ปรีชา มั่นคง | KG K3 | Mall booth | New | asks sibling discount |
| D13-L-00108 | ศิริพร แก้วมนี | KG K1 | Walk-in tour | New | **Dup of 00104** (typo, keyed twice) |

**Expected result after S2:** HOT 6 (Malee 95, Siriporn 100, Sarah 95, Daniel 90, Kittipong 90, James 85) · WARM 8 · COLD 2 (Nook, Chiang Mai) · JUNK 1 · DUPLICATE 3.
*(The S2 sample reply counts the 12 Sheet rows only: HOT 2 · WARM 5 · COLD 2 · DUPLICATE 2 · JUNK 1. The totals above also include the 8 D13 records.)*

---

## 11. Decisions & open questions

**Decided (1 Dec 2026, Asadang):**
- ✅ 1 Supervisor + 4 specialists.
- ✅ Parent channel = Web SDK widget on a DBS-styled static page hosted on **GitHub Pages** (local `http.server` backup; LINE OA → future).
- ✅ D13 mock = `localhost:8013` exposed via **ngrok**.
- ✅ Notifications = D13 Tasks/dashboard + Artemis Inbox (Outlook email → phase 2).
- ✅ DBS homepage look with Rama 5 data. The page is a static background + chat widget only (no clickable links), so the Baby Dragons question is closed.
- ✅ **All data is mocked** for this demo stage.

**Open questions (few)**

| # | Question | Proposed default | For |
|---|---|---|---|
| OQ-1 | Which Google account owns the demo Sheet / authorises Artemis? | A Gulf Edge demo Google account; re-authorise within 7 days of demo day (testing-mode tokens) | Asadang |
| OQ-2 | Agent Tables (+ SQL templates) enabled in the Artemis project used for Denla? | Assume yes (it was enabled for the Nov Denla kit); confirm in Resources → Tables | Asadang |
| OQ-3 | Include the stretch exec summary (S6) in the live run? | Yes if time allows; otherwise show it as a slide | Asadang |

**To confirm with Denla before the PoC / phase 2 (not needed for the demo):**
- D13 real fields, statuses and screens.
- Marketing's actual sheet format.
- Official fees, year groups, KG cut-offs, bus routes and offers.
- Scoring weights and Kru Ja's "Good Lead" definition.
- Follow-up round 1/2 and post-event proposals.
- PoC KPIs for K'Aom.
- The booth-audio key-in idea.
- Outlook/Entra ID setup with Gulf Edge or Denla IT.
