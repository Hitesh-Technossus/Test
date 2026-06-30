# Backend (FastAPI)

Stateless API for the To-Do app. No database — all task persistence lives in the
frontend's browser localStorage. This service only provides health checks and
optional validation support.

## Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

## Run

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.

## Endpoints

- `GET /api/health` -> `{"status": "ok"}`
- `POST /api/tasks/validate` body `{"title": string}` -> `{"valid": bool, "errors": string[]}`

CORS is enabled for `http://localhost:5173` and `http://localhost:3000`.
