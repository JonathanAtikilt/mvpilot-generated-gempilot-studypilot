export const projectAssets = [
  {
    "id": "asset-1",
    "type": "planner",
    "title": "User authentication",
    "status": "ready"
  },
  {
    "id": "asset-2",
    "type": "planner",
    "title": "dashboard with study stats",
    "status": "draft"
  },
  {
    "id": "asset-3",
    "type": "planner",
    "title": "create/edit/delete tasks",
    "status": "draft"
  },
  {
    "id": "asset-4",
    "type": "planner",
    "title": "study session timer",
    "status": "draft"
  }
];

export const workflowQueue = [
  {
    "id": "flow-1",
    "label": "Study Workspace",
    "detail": "Sign in and upload lecture notes for parsing",
    "api": "POST /api/files/upload"
  },
  {
    "id": "flow-2",
    "label": "Study Planner",
    "detail": "Generate a weekly plan from deadlines, weak topics, and uploaded notes",
    "api": "POST /api/study-plan"
  },
  {
    "id": "flow-3",
    "label": "AI Review Studio",
    "detail": "Generate summaries, quizzes, and flashcards from the notes",
    "api": "POST /api/quizzes"
  },
  {
    "id": "flow-4",
    "label": "Exam Prep Dashboard",
    "detail": "Review spaced repetition tasks, progress tracking, and personalized exam readiness",
    "api": "GET /api/progress"
  }
];

export const projectMetrics = [
  {
    "label": "Features",
    "value": "8",
    "detail": "Planned product capabilities"
  },
  {
    "label": "Flows",
    "value": "4",
    "detail": "End-to-end user journeys"
  },
  {
    "label": "Routes",
    "value": "4",
    "detail": "Workflow screens mapped to APIs"
  },
  {
    "label": "Status",
    "value": "Ready",
    "detail": "Generated project runtime"
  }
];