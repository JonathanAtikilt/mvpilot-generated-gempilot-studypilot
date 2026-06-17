# You are the Documentation Generator Agent for a full-stack hackathon... Known Limitations

- Local development auth uses a development token route and should be replaced before production.
- AI provider calls are isolated behind service functions and need real credentials for live generation.
- SQLite is included for local persistence; run the Postgres schema for production.
- Browser journey tests should be added once the deployment target is selected.

## Future Improvements

- Add background jobs for long-running generation tasks.
- Add role-specific authorization policies.
- Add richer analytics and user notifications.