# D13 – Denla Admissions (Mock)

FastAPI + SQLite + Jinja2 mock of the school D13 system for the Artemis demo.

## Run locally

```bash
cd d13-mock-api
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # D13_API_KEY=dbs-demo-key-2026
./run.sh               # http://localhost:8013
```

- **UI:** http://localhost:8013 (Dashboard, Leads, Events, Tasks, API log)
- **API base:** http://localhost:8013/api
- **Auth:** header `X-API-Key: dbs-demo-key-2026` on all `/api/*` except `/api/health`
- **Reset:** `POST /api/admin/reset` or the UI button

Seed CSVs live in `../data/`. SQLite file is `d13.db` (gitignored).

## Artemis

Expose with ngrok, then set project env:

- `D13_BASE_URL=https://<domain>/api`
- `D13_API_KEY` as a secret
