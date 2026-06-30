# Tasks App

A React + Vite + TypeScript Task/To-Do app. All task data is stored in the
browser's `localStorage` — the app works fully offline and never loses data
on refresh, even without the backend running.

A stateless FastAPI backend is included as an optional, supporting service.
It does not store any task data; it only provides a health check and
server-side title validation that the frontend uses when available.

## Project structure

- `backend/` — FastAPI service (health check + task title validation)
- `frontend/` — React + Vite + TypeScript Task/To-Do app

## Prerequisites

- Node.js 18+ (for the frontend)
- Python 3.10+ (for the backend)

## Run the backend (optional)

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. See
[backend/README.md](backend/README.md) for endpoint details.

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the printed local URL (defaults to `http://localhost:5173`). See
[frontend/README.md](frontend/README.md) for more details.

## Configuration

- `VITE_API_BASE` — base URL of the backend service, defaults to
  `http://localhost:8000` if unset. Set it in `frontend/.env` or your shell
  environment to point the app at a different backend.

The frontend works fully offline via `localStorage` even if the backend is
not running — the backend is only used for an "offline" status badge and
optional server-side validation.
