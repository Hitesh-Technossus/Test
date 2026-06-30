from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .models import HealthResponse, TaskValidateRequest, TaskValidateResponse
from .validation import validate_task_title

app = FastAPI(title="To-Do App Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok")


@app.post("/api/tasks/validate", response_model=TaskValidateResponse)
def validate_task(payload: TaskValidateRequest) -> TaskValidateResponse:
    return validate_task_title(payload)
