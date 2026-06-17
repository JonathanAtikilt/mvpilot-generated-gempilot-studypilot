"""FastAPI backend generated from planned API routes."""

from fastapi import FastAPI

from backend.db import list_activity, save_activity
from backend.models import TextAssetRequest


app = FastAPI(title="StudyPilot")
PROJECT_IDEA = "A web app that helps students track study sessions, manage tasks, and visualize weekly progress. Users can log study time per subject, set daily goals, and see streaks and charts on a personal dashboard."
PROJECT_FEATURES = [
  "User authentication",
  "dashboard with study stats",
  "create/edit/delete tasks",
  "study session timer",
  "weekly progress charts",
  "dark mode",
  "Implement stage: database",
  "Implement stage: backend"
]
API_ROUTES = [
  "POST /api/auth/login",
  "POST /api/uploads",
  "POST /api/files/upload",
  "GET /api/study-plan",
  "POST /api/study-plan",
  "POST /api/summaries",
  "POST /api/quizzes",
  "GET /api/flashcards/review",
  "GET /api/progress",
  "GET /api/dashboard"
]


@app.get('/health')
def health() -> dict[str, object]:
    return {'status': 'ok', 'service': app.title, 'routes': API_ROUTES}


@app.post('/api/auth/login')
def post_api_auth_login(payload: dict[str, object]) -> dict[str, object]:
    save_activity({'type': '/api/auth/login', 'title': str(payload.get('title', '/api/auth/login')), 'status': 'saved', 'payload': payload})
    return {'route': '/api/auth/login', 'method': 'POST', 'status': 'saved', 'payload': payload}


@app.post('/api/uploads')
def post_api_uploads(payload: dict[str, object]) -> dict[str, object]:
    save_activity({'type': '/api/uploads', 'title': str(payload.get('title', '/api/uploads')), 'status': 'saved', 'payload': payload})
    return {'route': '/api/uploads', 'method': 'POST', 'status': 'saved', 'payload': payload}


@app.post('/api/files/upload')
def post_api_files_upload(payload: dict[str, object]) -> dict[str, object]:
    save_activity({'type': '/api/files/upload', 'title': str(payload.get('title', '/api/files/upload')), 'status': 'saved', 'payload': payload})
    return {'route': '/api/files/upload', 'method': 'POST', 'status': 'saved', 'payload': payload}


@app.get('/api/study-plan')
def get_api_study_plan() -> dict[str, object]:
    return {'route': '/api/study-plan', 'method': 'GET', 'items': list_activity(), 'features': PROJECT_FEATURES[:4]}


@app.post('/api/study-plan')
def post_api_study_plan(payload: dict[str, object]) -> dict[str, object]:
    save_activity({'type': '/api/study-plan', 'title': str(payload.get('title', '/api/study-plan')), 'status': 'saved', 'payload': payload})
    return {'route': '/api/study-plan', 'method': 'POST', 'status': 'saved', 'payload': payload}


@app.post('/api/summaries')
def post_api_summaries(payload: dict[str, object]) -> dict[str, object]:
    save_activity({'type': '/api/summaries', 'title': str(payload.get('title', '/api/summaries')), 'status': 'saved', 'payload': payload})
    return {'route': '/api/summaries', 'method': 'POST', 'status': 'saved', 'payload': payload}


@app.post('/api/quizzes')
def post_api_quizzes(payload: dict[str, object]) -> dict[str, object]:
    save_activity({'type': '/api/quizzes', 'title': str(payload.get('title', '/api/quizzes')), 'status': 'saved', 'payload': payload})
    return {'route': '/api/quizzes', 'method': 'POST', 'status': 'saved', 'payload': payload}


@app.get('/api/flashcards/review')
def get_api_flashcards_review() -> dict[str, object]:
    return {'route': '/api/flashcards/review', 'method': 'GET', 'items': list_activity(), 'features': PROJECT_FEATURES[:4]}


@app.get('/api/progress')
def get_api_progress() -> dict[str, object]:
    return {'route': '/api/progress', 'method': 'GET', 'items': list_activity(), 'features': PROJECT_FEATURES[:4]}


@app.get('/api/dashboard')
def get_api_dashboard() -> dict[str, object]:
    return {'route': '/api/dashboard', 'method': 'GET', 'items': list_activity(), 'features': PROJECT_FEATURES[:4]}