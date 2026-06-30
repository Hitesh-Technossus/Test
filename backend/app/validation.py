from .models import TaskValidateRequest, TaskValidateResponse

MAX_TITLE_LENGTH = 200


def validate_task_title(payload: TaskValidateRequest) -> TaskValidateResponse:
    title = payload.title.strip()
    errors: list[str] = []

    if not title:
        errors.append("Title must not be empty")
    if len(title) > MAX_TITLE_LENGTH:
        errors.append(f"Title must be at most {MAX_TITLE_LENGTH} characters")

    return TaskValidateResponse(valid=not errors, errors=errors)
