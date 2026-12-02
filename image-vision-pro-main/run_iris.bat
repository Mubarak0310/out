@echo off
TITLE IRIS VISION PRO - NEURAL ENGINE
COLOR 0D
SETLOCAL EnableDelayedExpansion

:: Ensure we are in the script's directory (handles drive changes)
pushd "%~dp0"

:: Set the project directory name
SET "PROJECT_DIR=image-vision-pro-main"

echo ===================================================
echo        👁️  IRIS VISION PRO: BOOTING SYSTEM
echo ===================================================
echo.

:: Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [CRITICAL ERROR] Node.js is not installed.
    echo Please install it from https://nodejs.org/
    echo IRIS Vision Pro requires Node.js to run the neural models.
    pause
    exit /b
)

echo [1/3] Navigating to Neural Core...
if not exist "%PROJECT_DIR%" (
    echo [ERROR] Folder "%PROJECT_DIR%" not found in:
    echo %cd%
    pause
    exit /b
)
cd /d "%PROJECT_DIR%"

echo [2/3] Validating Neural Layers (Dependencies)...
if not exist "node_modules\" (
    echo [INFO] First run detected on this machine. 
    echo Downloading system libraries... This may take a few minutes.
    call npm install
) else (
    echo [INFO] System libraries verified.
)

echo.
echo [3/3] Launching Neural Interface...
echo ---------------------------------------------------
echo System status: [ACTIVE]
echo Interface: http://localhost:8080
echo ---------------------------------------------------
echo.

:: Automatically open browser after a short delay (3 seconds)
timeout /t 3 /nobreak >nul
start "" "http://localhost:8080"

:: Start the dev server
call npm run dev

popd
pause
