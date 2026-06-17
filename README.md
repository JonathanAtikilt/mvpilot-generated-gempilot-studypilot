# StudyPilot

A web app that helps students track study sessions, manage tasks, and visualize weekly progress. Users can log study time per subject, set daily goals, and see streaks and charts on a personal dashboard.

Generated as a **Advanced Project** for a **web app**. The repository is structured as a complete, hackathon-ready full-stack project with authentication, polished UI flows, database-backed data, seed/sample data, API contracts, tests, documentation, demo video materials, and deployment notes.

## Target Users

- Primary user
- Admin or operator

## Core Features

- User authentication
- dashboard with study stats
- create/edit/delete tasks
- study session timer
- weekly progress charts
- dark mode
- Implement stage: database
- Implement stage: backend

## Advanced Features

- Authenticated workspace
- Operational dashboard
- Generated project evidence log

## Tech Stack

React + TypeScript frontend, FastAPI backend, PostgreSQL database

## API Plan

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

## Demo

Use the demo materials in `demo/` to record or present the project:

- `demo/script.md` - timestamped spoken script for the full product flow.
- `demo/storyboard.md` - shot-by-shot recording plan tied to real screens and routes.
- `demo/demo_walkthrough.md` - click-by-click local walkthrough.
- `demo/video_outline.md` - concise outline for a hackathon submission video.
- `demo/voiceover.md` - optional narration copy.

Demo flow:

- Study Workspace: Sign in and upload lecture notes for parsing (`POST /api/files/upload`)
- Study Planner: Generate a weekly plan from deadlines, weak topics, and uploaded notes (`POST /api/study-plan`)
- AI Review Studio: Generate summaries, quizzes, and flashcards from the notes (`POST /api/quizzes`)
- Exam Prep Dashboard: Review spaced repetition tasks, progress tracking, and personalized exam readiness (`GET /api/progress`)

## Run Locally

```bash
npm install
npm run dev
```

In another terminal:

```bash
pip install -r requirements.txt
uvicorn backend.main:app --reload
```

## Test

```bash
pytest
npm run build
```

## Seed Data

Sample data lives in `data/seed.json`. Run `python scripts/seed_data.py` after installing backend dependencies to load demo activity into the local database.

## Hackathon Submission

See `docs/HACKATHON_SUBMISSION.md` for the problem statement, differentiators, technical proof, and final judging summary.

## Environment

Copy `.env.example` and set backend-only secrets in the backend deployment environment. Never commit real `.env` files.