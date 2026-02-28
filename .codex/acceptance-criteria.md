# Acceptance Criteria

## Build and Run
- ` .codex\build.cmd ` completes successfully.
- Backend artifact exists at `target/monitor-0.0.1-SNAPSHOT.jar`.

## Backend
- App starts with MySQL credentials provided.
- Missing database is auto-created.
- Flyway migrations run on startup.
- API endpoints respond for sensors, sensor types, readings, dashboard.

## Frontend
- App loads at configured Vite URL with visible UI.
- No blank page on normal startup.
- If runtime UI error occurs, user sees clear error fallback.
- Dashboard, Sensors, History routes render.

## End-to-End
- Create sensor type -> create sensor -> observe in dashboard.
- History query returns chart/no-data state correctly.

