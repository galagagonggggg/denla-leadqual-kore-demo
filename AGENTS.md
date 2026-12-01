# Denla (DBS) AI Lead Qualification — Kore.ai Artemis demo

Instructions for the coding agent working in this repo.

## Read first
1. `docs/SOP.md` — the build guide. It is the primary spec. Follow it.
2. `docs/BRD.md` — business context, D13 endpoint list (BRD §9.4), Google Sheet setup (BRD §9.3).
3. `docs/QA-Test-Script.md` — the QA cases to run once things are built.

## How to build
- Use the Arch guidance skills in `.cursor/skills/` (arch-platform, arch-topology, arch-tool-design, arch-workflow-design, etc.) for how to build on Artemis.
- Build the agents in Artemis with the `arch-agent-platform` MCP tools (configured in `.cursor/mcp.json`).
- Agents (1 + 4): `Admissions_Supervisor`, then the specialists `Lead_Intake`, `Lead_Qualify`, `Parent_Engage`, `FollowUp`.
- Order: build the D13 mock app first (Artemis tools need its ngrok URL). Then create the supervisor first, then the specialists, then wire all handoffs. See SOP §S7 for detailed steps (it builds Lead_Qualify before the other specialists because the scoring rubric is shared).
- Use the mock tools, sample responses and test data from the SOP and `data/`. Mock data only — no real Denla data, no real parent contacts.

## Repo layout (overrides the folder names in the SOP)
- `d13-mock/` — D13 mock app (the SOP calls it `d13-mock-api`). FastAPI (+ SQLite + Jinja2), port **8013**, seeded from the CSVs in `data/` on start, `POST /api/admin/reset` to reseed. Spec: SOP §S6, endpoints: BRD §9.4. Exposed to Artemis via ngrok (`D13_BASE_URL`).
- `web/parent-page/` — static parent page (the SOP calls it `demo-page`): `dbs-homepage-bg.png` as a static background, only the Artemis Web SDK widget bottom-right is interactive. Plain static files for GitHub Pages; no build step, no server code. Spec: SOP §S5.
- `data/` — mock CSVs. `consolidated_leads_expected.csv` is the answer key for scoring.
- `docs/` — SOP, BRD, QA script, build log.

## Rules
- Agent replies to parents/staff: **Thai**. Code, comments and docs: **English**.
- Never put secrets in git; use `.env` (gitignored) for `D13_API_KEY` etc.
- Log progress in `docs/BUILD_LOG.md` (date, what was built, what was tested, issues).
- Do not push to any remote unless the user asks.
