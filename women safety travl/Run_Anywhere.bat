@echo off
SETLOCAL EnableExtensions EnableDelayedExpansion
title LadyPath - Universal Launcher
color 0B

:: --- Configuration ---
set "PROJECT_DIR=%~dp0"
set "FRONTEND_PORT=3000"
set "BACKEND_PORT=5000"

:: --- UX Elements ---
echo.
echo    ====================================================
echo    =                                                  =
echo    =          LADYPATH SAFETY SYSTEM LAUNCHER         =
echo    =          (Universal Portable Edition)           =
echo    =                                                  =
echo    ====================================================
echo    [Location]: %PROJECT_DIR%
echo.

:: --- Step 1: Set Working Directory ---
cd /d "%PROJECT_DIR%"
if %ERRORLEVEL% NEQ 0 (
    echo [Error] Failed to set working directory.
    echo Please ensure the project folder exists and is accessible.
    pause
    exit /b 1
)

:: --- Step 2: Prerequisites Check ---
echo [1/4] Checking Environment...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [Critical Error] Node.js is NOT installed or not in your PATH.
    echo Download and install it from: https://nodejs.org/
    pause
    exit /b 1
)

where npm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [Critical Error] NPM is missing. Please reinstall Node.js.
    pause
    exit /b 1
)

:: --- Step 3: Dependency Check ---
echo [2/4] Validating Dependencies...
if not exist "node_modules\" (
    echo [Warning] node_modules not found. Starting fresh installation...
    echo This may take a few minutes depending on your internet speed.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [Error] NPM install failed. Check your internet connection.
        pause
        exit /b 1
    )
) else (
    echo [Status] Dependencies found.
)

:: --- Step 4: Port Cleanup (Optional but helpful) ---
echo [3/4] Preparing Ports...
:: Try to free up ports if they are stuck
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :%FRONTEND_PORT%') do (
    if NOT "%%a"=="0" taskkill /F /PID %%a /T >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :%BACKEND_PORT%') do (
    if NOT "%%a"=="0" taskkill /F /PID %%a /T >nul 2>&1
)

:: --- Step 5: Final Deployment ---
echo [4/4] Deploying System Modules...

:: Start Backend
echo [Backend] Launching SQLite Vault Hub...
start "LadyPath-Backend" /min cmd /c "node server.js"

:: Give backend a moment to initialize the database
timeout /t 3 /nobreak >nul

:: Start Frontend
echo [Frontend] Initializing Violet UI Engine...
set "BROWSER=none"
start "LadyPath-Frontend" /min cmd /c "npm start"

echo.
echo [Success] System is initializing in the background.
echo [Status]  Access your safety interface at: http://localhost:3000
echo.
echo Waiting for UI synchronization (approx 10s)...
timeout /t 10 /nobreak >nul

:: Launch Browser
start "" "http://localhost:3000"

echo.
echo =======================================================
echo          SYSTEM IS LIVE AND MONITORING
echo =======================================================
echo.
echo Keep this window open while using the application.
echo To safely SHUTDOWN all services, press any key.
echo.
pause

:: --- Shutdown Sequence ---
echo [Action] Initiating System Shutdown...
taskkill /F /IM node.exe /T >nul 2>&1
echo [Status] All processes terminated. Goodbye.
timeout /t 2 >nul
exit
