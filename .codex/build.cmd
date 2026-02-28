@echo off
setlocal

cd /d "%~dp0\.."

echo [codex] Building Industrial Monitor repo...

call node --version >nul 2>&1
if errorlevel 1 (
  echo [codex] ERROR: node is not installed or not in PATH.
  exit /b 1
)

call npm --version >nul 2>&1
if errorlevel 1 (
  echo [codex] ERROR: npm is not installed or not in PATH.
  exit /b 1
)

call mvn --version >nul 2>&1
if errorlevel 1 (
  echo [codex] ERROR: mvn is not installed or not in PATH.
  exit /b 1
)

echo [codex] Step 1/3 - Installing frontend dependencies
call npm --prefix frontend install
if errorlevel 1 (
  echo [codex] ERROR: frontend dependency install failed.
  exit /b 1
)

echo [codex] Step 2/3 - Building frontend
call npm --prefix frontend run build
if errorlevel 1 (
  echo [codex] ERROR: frontend build failed.
  exit /b 1
)

echo [codex] Step 3/3 - Building backend jar
call mvn -DskipTests clean package
if errorlevel 1 (
  echo [codex] ERROR: backend build failed.
  exit /b 1
)

echo [codex] Build completed successfully.
echo [codex] Backend artifact: target\monitor-0.0.1-SNAPSHOT.jar
exit /b 0
