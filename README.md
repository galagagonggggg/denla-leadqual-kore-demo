# Denla (DBS) — AI Lead Qualification demo on Kore.ai Artemis

**Client:** Denla British School (DBS), Rama 5 campus (DLTS + KG)
**Use case:** AI helps the admissions team (Kru Ja) key in leads, merge Google Sheet + D13 leads, remove junk and duplicates, score and rank leads (HOT/WARM/COLD), suggest the offer and next step, chat with DLTS parents to book tours, and draft follow-ups. All data is mocked.

## Agents (1 + 4)
| Agent | Role |
|---|---|
| `Admissions_Supervisor` | Greets, finds intent, routes to specialists, escalates to staff |
| `Lead_Intake` | Keys notes into D13, syncs the Google Sheet, de-duplicates, links siblings |
| `Lead_Qualify` | Scores leads out of 100 (80+ HOT, 50–79 WARM, <50 COLD), call briefs, offer + next step |
| `Parent_Engage` | Parent-facing Web SDK chat (DLTS only), tour booking, staff handoff |
| `FollowUp` | Drafts no-show, post-event and round 1/2 follow-up messages |

## Layout
- `docs/` — `SOP.md` (build guide), `BRD.md`, `QA-Test-Script.md`, `BUILD_LOG.md`
- `data/` — mock CSVs (+ `consolidated_leads_expected.csv` answer key)
- `d13-mock-api/` — D13 mock app (FastAPI, port 8013) — **running locally**; ngrok `https://although-lagoon-engaged.ngrok-free.dev`
- `demo-page/` — static Web SDK page on the DBS background (GitHub Pages) — to be built
- `.cursor/mcp.json`, `.mcp.json` — Kore.ai Arch MCP (`@koreai/arch-mcp-tools`)
- `.cursor/skills/` — Arch build-guidance skills

## Starter prompt (paste into Cursor)
> Read docs/SOP.md and follow its build order: build the D13 mock app first, then the Artemis agents using the Arch MCP.
