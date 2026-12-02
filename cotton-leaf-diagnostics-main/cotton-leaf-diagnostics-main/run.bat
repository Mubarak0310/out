@echo off
title CottonGuard AI - Project Runner
echo Checking for dependencies...
if not exist node_modules (
    echo Installing...
    call npm install
)
echo Starting the app...
call npm run dev
pause
