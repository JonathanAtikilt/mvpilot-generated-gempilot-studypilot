"""Request and response schemas for the generated project."""

from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    email: str = 'user@example.com'
    role: str = 'owner'


class TextAssetRequest(BaseModel):
    title: str = Field(min_length=1)
    content: str = Field(min_length=1)
    route: str | None = None


class QuizRequest(BaseModel):
    source_id: str | None = None
    content: str = Field(min_length=1)
    difficulty: str = 'adaptive'


PROJECT_NAME = "StudyPilot"
FEATURES = [
  "User authentication",
  "dashboard with study stats",
  "create/edit/delete tasks",
  "study session timer",
  "weekly progress charts",
  "dark mode",
  "Implement stage: database",
  "Implement stage: backend"
]