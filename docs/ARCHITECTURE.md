# StudyPilot Architecture

Original idea: A web app that helps students track study sessions, manage tasks, and visualize weekly progress. Users can log study time per subject, set daily goals, and see streaks and charts on a personal dashboard.

## Stack

React + TypeScript frontend, FastAPI backend, PostgreSQL database

## Frontend Architecture

- React application with authenticated workspace, generation flow, review queue, and dashboard views.
- `src/lib/api.js` isolates backend calls from the UI.
- `src/state/projectState.js` seeds domain-specific review, dashboard, and asset state.

## Backend Architecture

- FastAPI app in `backend/main.py` exposes auth, upload, generation, review, dashboard, and health routes.
- `backend/services.py` owns domain logic and can be replaced with live model/provider calls.
- `backend/db.py` stores activity locally and marks the persistence boundary for Postgres/Supabase.

## Data Model

- users
- study_assets
- activity_logs

## API Design

- POST /api/auth/login
- POST /api/uploads
- POST /api/files/upload
- GET /api/study-plan
- POST /api/study-plan
- POST /api/summaries
- POST /api/quizzes
- GET /api/flashcards/review
- GET /api/progress
- GET /api/dashboard

## Auth And Authorization

- Development token route is included for local flow testing.
- Production deployment should replace the dev token with Supabase Auth, Clerk, Auth.js, or the selected auth provider.
- Service-role keys and provider secrets must remain backend-only.

## Implementation Notes

- Implement stage: database
- Implement stage: backend
- Implement stage: frontend
- Implement stage: tests
- Implement stage: docs
- Implement stage: demo