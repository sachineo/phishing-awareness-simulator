@echo off
setlocal

cd /d "%~dp0"

echo Starting Phishing Awareness Simulator...
echo.

if not exist "node_modules" (
  echo Installing dependencies. This may take a minute...
  call npm install
  if errorlevel 1 (
    echo.
    echo Failed to install dependencies.
    pause
    exit /b 1
  )
)

start "" "http://127.0.0.1:5174"

echo App will open at http://127.0.0.1:5174
echo Keep this window open while using the app.
echo Press Ctrl+C to stop the server.
echo.

call npm run dev -- --port 5174

pause
