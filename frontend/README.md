# Tasks Frontend

A React + Vite + TypeScript Task/To-Do app. All task data is stored in the
browser's `localStorage` — there is no backend database and no data is lost
on page refresh.

## Install & run

```bash
npm install
npm run dev
```

Open the printed local URL (defaults to http://localhost:5173).

## Build

```bash
npm run build
```

## Configuration

- `VITE_API_BASE` — base URL of the backend service. Defaults to
  `http://localhost:8000` if unset. Set it in a `.env` file or your shell
  environment to point the app at a different backend.

## Features

- Create, edit, delete, and mark tasks complete/incomplete
- Pending and Completed tabs
- Inline validation rejects empty/whitespace-only task titles
- A reminder banner (plus a browser notification, if permission is granted)
  appears every 30 minutes while pending tasks exist
- Responsive layout for mobile and desktop

## Relationship to the backend

This app works fully offline. The optional FastAPI backend
(`http://localhost:8000`) is used only as a supporting service:

- `GET /api/health` — shown in the header as an "offline" badge when the
  backend isn't reachable
- `POST /api/tasks/validate` — used for server-side title validation when
  available

If the backend is unreachable, requests time out quickly and the app falls
back to client-side validation (rejecting empty/whitespace-only titles).
Task data itself is never read from or written to the backend — it always
lives in `localStorage`.
