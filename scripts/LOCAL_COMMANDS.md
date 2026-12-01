# Local demo — start / stop commands

Run these from the **repo root**:

```bash
cd /Users/galagagonggggg/Projects/denla-leadqual-kore-demo
```

| Service | Port / URL | Purpose |
|---|---|---|
| D13 mock API + UI | `http://localhost:8013` | Staff mock CRM (Artemis tools call this via ngrok) |
| ngrok → D13 | `https://although-lagoon-engaged.ngrok-free.dev` | Public URL for Artemis |
| demo-page | `http://localhost:8080` | Parent Web SDK page (no ngrok needed) |

Do **not** ngrok the demo-page unless you also add that origin to the Web SDK Allowed Origins.

---

## Start (3 terminals)

### Terminal 1 — D13 mock API

```bash
cd /Users/galagagonggggg/Projects/denla-leadqual-kore-demo/d13-mock-api
python3 -m venv .venv 2>/dev/null || true
source .venv/bin/activate
pip install -q -r requirements.txt
./run.sh
```

Expect: `http://localhost:8013` (UI) and `http://localhost:8013/api/health`.

### Terminal 2 — ngrok (D13 only)

```bash
ngrok http --url=although-lagoon-engaged.ngrok-free.dev 8013
```

Keep this terminal open. Inspector: `http://127.0.0.1:4040`

### Terminal 3 — demo-page

```bash
cd /Users/galagagonggggg/Projects/denla-leadqual-kore-demo/demo-page
python3 -m http.server 8080
```

Open: `http://localhost:8080`

---

## One-liner background start (optional)

From repo root (logs under `/tmp`):

```bash
REPO=/Users/galagagonggggg/Projects/denla-leadqual-kore-demo

# D13
(cd "$REPO/d13-mock-api" && source .venv/bin/activate && ./run.sh) > /tmp/dbs-d13.log 2>&1 &

# ngrok → 8013
ngrok http --url=although-lagoon-engaged.ngrok-free.dev 8013 > /tmp/dbs-ngrok.log 2>&1 &

# demo-page
(cd "$REPO/demo-page" && python3 -m http.server 8080) > /tmp/dbs-demo.log 2>&1 &
```

---

## Stop

```bash
# demo-page (:8080)
pkill -f "http.server 8080" 2>/dev/null || true

# ngrok (this project's D13 tunnel)
pkill -f "ngrok http .*8013" 2>/dev/null || true
# fallback if the pattern above misses:
# pkill -f "ngrok http" 2>/dev/null || true

# D13 uvicorn (:8013)
pkill -f "uvicorn app:app .*8013" 2>/dev/null || true
```

Or stop by port (macOS):

```bash
lsof -tiTCP:8080 -sTCP:LISTEN | xargs kill 2>/dev/null || true
lsof -tiTCP:8013 -sTCP:LISTEN | xargs kill 2>/dev/null || true
pkill -f "ngrok http .*8013" 2>/dev/null || true
```

---

## Health check

```bash
curl -s -o /dev/null -w "d13_local:%{http_code}\n" -H "X-API-Key: dbs-demo-key-2026" http://127.0.0.1:8013/api/health
curl -s -o /dev/null -w "d13_ngrok:%{http_code}\n" -H "X-API-Key: dbs-demo-key-2026" -H "ngrok-skip-browser-warning: 1" https://although-lagoon-engaged.ngrok-free.dev/api/health
curl -s -o /dev/null -w "demo:%{http_code}\n" http://127.0.0.1:8080/
```

All three should print `200`.

---

## Demo URLs

| Who | Open |
|---|---|
| Parent widget | http://localhost:8080 |
| Staff D13 UI | http://localhost:8013 |
| Staff agents | Kore Studio playground (Admissions_Supervisor) |
| Artemis D13 base | `https://although-lagoon-engaged.ngrok-free.dev/api` (`D13_BASE_URL`) |

If ngrok’s static domain changes, update Artemis project env `D13_BASE_URL` and start a **new** chat session.
