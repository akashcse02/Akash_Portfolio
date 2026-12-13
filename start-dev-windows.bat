@echo off
setlocal
cd /d "%~dp0"

echo ================================================
echo   STARTING AKASH ISLAM PORTFOLIO
 echo ================================================
where node >nul 2>nul || (echo Node.js is not installed.& pause & exit /b 1)
where npm >nul 2>nul || (echo npm was not found.& pause & exit /b 1)

if not exist "node_modules" (
  echo Frontend packages missing. Installing...
  call npm install || (echo Frontend installation failed.& pause & exit /b 1)
)
if not exist "backend\node_modules" (
  echo Backend packages missing. Installing...
  call npm --prefix backend install || (echo Backend installation failed.& pause & exit /b 1)
)
if not exist "backend\.env" copy "backend\.env.example" "backend\.env" >nul

start "AKASH Portfolio API" cmd /k "cd /d ""%~dp0backend"" && npm run dev"
timeout /t 2 /nobreak >nul
start "AKASH Portfolio Frontend" cmd /k "cd /d ""%~dp0"" && npm run dev"
echo.
echo Frontend: http://localhost:5173
echo API health: http://localhost:4000/api/health
echo Admin: http://localhost:5173/admin
echo.
echo Note: MongoDB must be configured in backend\.env for Admin and database-backed messages.
