@echo off
setlocal
cd /d "%~dp0"

echo ================================================
echo   AKASH ISLAM PORTFOLIO - WINDOWS SETUP
echo ================================================
where node >nul 2>nul || (echo Node.js is not installed. Install Node.js 20 LTS or newer first.& pause & exit /b 1)
where npm >nul 2>nul || (echo npm was not found. Reinstall Node.js with npm included.& pause & exit /b 1)

echo Installing frontend dependencies...
call npm install
if errorlevel 1 goto fail

echo Installing backend dependencies...
cd /d "%~dp0backend"
call npm install
if errorlevel 1 goto fail

if not exist ".env" (
  copy ".env.example" ".env" >nul
  echo Created backend\.env from the example file.
)

echo.
echo Setup completed.
echo Edit backend\.env to configure MongoDB, Admin, SMTP and optional Gemini.
echo Then double-click start-dev-windows.bat.
pause
exit /b 0

:fail
echo.
echo Installation failed. Check Node.js, internet access and npm registry connectivity.
pause
exit /b 1
