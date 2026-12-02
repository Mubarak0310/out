@echo off
SETLOCAL EnableDelayedExpansion

title CottonGuard AI - Starter
echo ==========================================
echo    CottonGuard AI Diagnostic Tool
echo ==========================================

:: Check if Node.js is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. 
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b
)

:: Navigate to the project directory
cd /d "%~dp0cotton-leaf-diagnostics-main"

:: Check if package.json exists to confirm directory
if not exist "package.json" (
    echo [ERROR] Could not find package.json in %cd%
    echo Please make sure the folder 'cotton-leaf-diagnostics-main' exists.
    pause
    exit /b
)

:: Check for node_modules
if not exist "node_modules\" (
    echo [INFO] First time setup: Installing dependencies...
    call npm install
    if !errorlevel! neq 0 (
        echo [ERROR] npm install failed. Check your internet connection.
        pause
        exit /b
    )
)

echo [INFO] Starting the development server...
echo [TIP] Once the server starts, open http://localhost:8080 in your browser.
echo ------------------------------------------

:: Run the dev script
call npm run dev

if %errorlevel% neq 0 (
    echo [WARNING] The program closed with an error (Code: %errorlevel%).
)

pause
