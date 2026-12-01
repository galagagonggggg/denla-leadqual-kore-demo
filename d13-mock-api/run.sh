#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
exec uvicorn app:app --host 0.0.0.0 --port 8013 --reload
