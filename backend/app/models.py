from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str


class TaskValidateRequest(BaseModel):
    title: str


class TaskValidateResponse(BaseModel):
    valid: bool
    errors: list[str]
