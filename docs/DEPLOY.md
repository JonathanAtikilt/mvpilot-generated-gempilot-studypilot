# Deploy StudyPilot

## Frontend

1. Import the GitHub repository in Vercel, Netlify, or another static host.
2. Build command: `npm run build`.
3. Output directory: `dist`.
4. Set `VITE_API_BASE_URL` to the deployed backend URL.

## Backend

1. Deploy `backend/` as a Python web service on Render, Railway, Fly.io, or a container host.
2. Start command: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`.
3. Set `DATABASE_URL`, auth secrets, and provider keys in the backend environment.
4. Run the SQL in `docs/DATABASE_SCHEMA.sql` on your Postgres/Supabase project.

Repository: <your-github-repo-url>