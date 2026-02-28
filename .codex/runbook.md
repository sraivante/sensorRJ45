# Runbook

## One-Command Build
```bat
.codex\build.cmd
```

## Dev Run (manual)
1. Backend:
```bat
mvn spring-boot:run
```

2. Frontend:
```bat
cd frontend
npm install
npm run dev
```

## Environment
- MySQL running on `localhost:3306`.
- Update `src/main/resources/application.yml` for DB username/password as needed.
- Backend default port: `8080`.
- Frontend dev port: `3000` (strict).

