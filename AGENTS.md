# Codex Project Instructions

You are building the **RJ45 Industrial Sensor Monitoring** system from scratch.

Read these files in order before coding:
1. `.codex/project-overview.md`
2. `.codex/tech-stack.md`
3. `.codex/requirements.md`
4. `.codex/ui-spec.md`
5. `.codex/acceptance-criteria.md`
6. `.codex/runbook.md`

Execution rules:
- Implement backend and frontend incrementally with runnable checkpoints.
- Prefer small commits/patches and keep architecture clean (controller/service/repository separation).
- Use MySQL + Flyway migrations (idempotent startup).
- Keep API contracts stable and documented in code comments where needed.
- If UI reference images exist under `.codex/ui/`, match layout and spacing closely.
- If any requirement is unclear, list assumptions explicitly before implementing.

Definition of done:
- Project builds with one command from `.codex/build.cmd`.
- Backend starts and auto-creates database if missing.
- Frontend renders dashboard/sensors/history screens without blank page.
- Core API flows work end-to-end.

