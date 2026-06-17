# StudyPilot Walkthrough

Project idea: A web app that helps students track study sessions, manage tasks, and visualize weekly progress. Users can log study time per subject, set daily goals, and see streaks and charts on a personal dashboard.

## Product Features To Show

- User authentication
- dashboard with study stats
- create/edit/delete tasks
- study session timer
- weekly progress charts
- dark mode
- Implement stage: database
- Implement stage: backend

This walkthrough demonstrates StudyPilot's full study loop: dashboard, planner, upload, flashcards, quizzes, and progress tracking.

## Click Path

1. **Study Workspace** - Sign in and upload lecture notes for parsing (`POST /api/files/upload`)
2. **Study Planner** - Generate a weekly plan from deadlines, weak topics, and uploaded notes (`POST /api/study-plan`)
3. **AI Review Studio** - Generate summaries, quizzes, and flashcards from the notes (`POST /api/quizzes`)
4. **Exam Prep Dashboard** - Review spaced repetition tasks, progress tracking, and personalized exam readiness (`GET /api/progress`)

## API Evidence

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