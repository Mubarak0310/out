@echo off
setlocal
title LadyPath - Premium Women's Safety System
color 05

:: --- Header ---
echo.
echo     ###################################################
echo     ##                                               ##
echo     ##            LADYPATH SAFETY SYSTEM             ##
echo     ##           (Violet Premium Edition)            ##
echo     ##                                               ##
echo     ###################################################
echo.
echo     [System] Initializing Environment...
echo.

:: --- Cleanup Option ---
set /p CLEAN="[Question] Kill existing LadyPath processes? (Y/N): "
if /i "%CLEAN%"=="Y" (
    echo [Action] Cleaning up ports 3000 and 5000...
    taskkill /F /IM node.exe /T >nul 2>&1
    echo [Status] Processes cleared.
)

:: --- Directory Setup ---
cd /d "%~dp0"

:: --- Prerequisites ---
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [Error] Node.js is missing. Please install from nodejs.org
    pause
    exit /b 1
)

:: --- Dependency Check ---
if not exist "node_modules\" (
    echo [Info] First time setup detected. Installing dependencies...
    echo [Info] This may take 2-3 minutes. Please wait...
    call npm install
)

:: --- Server Initialization ---
echo [Info] Deploying Backend (SQLite Vault)...
start "LadyPath Backend (Vault)" /min cmd /c "node server.js"

:: Give the database a moment to wake up
timeout /t 2 /nobreak >nul

echo [Info] Deploying Frontend (Violet UI)...
:: BROWSER=none prevents duplicate tab opening
set BROWSER=none
start "LadyPath Frontend (UI)" /min cmd /c "npm start"

:: --- Final Launch ---
echo.
echo [Status] System successfully deployed.
echo [Link]   Frontend: http://localhost:3000
echo [Link]   Backend:  http://localhost:5000
echo.
echo [Wait]   Waiting for final sync (10s)...
timeout /t 10 /nobreak >nul

echo [Action] Launching Premium Interface...
start "" "http://localhost:3000"

echo.
echo #######################################################
echo ##                                                   ##
echo ##   LadyPath is now LIVE at http://localhost:3000   ##
echo ##                                                   ##
echo ##   Keep this window open to monitor system health. ##
echo ##   Press any key to shutdown the interface.        ##
echo ##                                                   ##
echo #######################################################
echo.

pause

:: Optional Shutdown
taskkill /F /IM node.exe /T >nul 2>&1
echo [Status] System offline.
exit
