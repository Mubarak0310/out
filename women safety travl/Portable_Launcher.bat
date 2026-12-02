@echo off
:: LADYPATH - ULTIMATE PORTABLE LAUNCHER
:: Designed to run on any Windows machine regardless of folder location or drive (including Network Drives)

:: Set UTF-8 encoding for special characters in paths
chcp 65001 >nul

SETLOCAL EnableExtensions EnableDelayedExpansion
title LadyPath - Universal System
color 05

:: --- STEP 0: Set Context (Handles UNC paths/Network shares better than CD) ---
pushd "%~dp0"
echo [System] Working Directory: %CD%

:: --- STEP 1: Environment Validation ---
echo [System] Validating Prerequisites...

node -v >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Node.js is NOT installed.
    echo This project requires Node.js to run. 
    echo Please install it from: https://nodejs.org/
    echo.
    pause
    popd
    exit /b 1
)

:: --- STEP 2: Dependency Verification ---
if not exist "node_modules\" (
    echo [System] First initialization detected. Installing dependencies...
    echo [System] This might take a few minutes...
    call npm install --no-audit --no-fund
    if !ERRORLEVEL! NEQ 0 (
        echo [ERROR] Dependency installation failed. Check your internet link.
        pause
        popd
        exit /b 1
    )
)

:: --- STEP 3: Clean Existing Processes ---
:: Sometimes ports stay locked if the previous session crashed.
echo [System] Recycling system ports...
taskkill /F /IM node.exe /T >nul 2>&1

:: --- STEP 4: Launching System Modules ---
echo [System] Deploying Backend (SQLite Vault)...
:: We use /B to run in the background of THIS window, or START for separate windows.
:: Starting separate minimized windows keeps the main console clean.
start "LadyPath-Backend" /min cmd /k "node server.js"

echo [System] Deploying Frontend (Violet UI)...
:: Set BROWSER=none to manage the launch manually for better sync
set BROWSER=none
start "LadyPath-Frontend" /min cmd /k "npm start"

:: --- STEP 5: Final Sync and Launch ---
echo.
echo    [SUCCESS] Modules are initializing.
echo    [Status]  Syncing with safety nodes...
timeout /t 10 /nobreak >nul

echo [System] Launching User Interface...
start "" "http://localhost:3000"

echo.
echo #######################################################
echo ##                                                   ##
echo ##   LadyPath is now LIVE at http://localhost:3000   ##
echo ##                                                   ##
echo ##   Keep this window open to maintain the system.   ##
echo ##   Press any key to SHUTDOWN the application.      ##
echo ##                                                   ##
echo #######################################################
echo.

pause

:: SHUTDOWN
echo [System] Terminating all nodes...
taskkill /F /IM node.exe /T >nul 2>&1
popd
echo [System] Offline.
exit
