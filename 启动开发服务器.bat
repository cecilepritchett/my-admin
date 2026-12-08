@echo off
title my-admin dev server
cd /d D:\projects\my-admin
if errorlevel 1 goto nofolder
where node >nul 2>nul
if errorlevel 1 goto nonode
if exist node_modules goto run
echo [1/2] Installing dependencies, please wait...
call npm install
if errorlevel 1 goto installfail
:run
echo [2/2] Starting dev server...
if defined NO_BROWSER goto skipbrowser
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process 'http://localhost:5173'"
:skipbrowser
npm run dev
echo.
echo Dev server stopped.
pause
exit /b 0
:nofolder
echo [ERROR] Project folder not found: D:\projects\my-admin
pause
exit /b 1
:nonode
echo [ERROR] Node.js not found. Please install Node.js first.
pause
exit /b 1
:installfail
echo [ERROR] npm install failed. Check your network or npm registry.
pause
exit /b 1
