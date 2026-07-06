@echo off
title English With Lizzy Launcher
color 0A

echo.
echo ===========================================
echo      ENGLISH WITH LIZZY(TM) LAUNCHER
echo ===========================================
echo.

echo Starting API Server...
start "English With Lizzy API" cmd /k "cd /d "%~dp0artifacts\api-server" && set PORT=3000 && node --env-file=..\..\.env --enable-source-maps .\dist\index.mjs"

timeout /t 4 >nul

echo Starting Frontend...
start "English With Lizzy Frontend" cmd /k "cd /d "%~dp0artifacts\english-with-lizzy" && pnpm run dev"

timeout /t 6 >nul

echo Opening browser...
start http://localhost:5173

echo.
echo ===========================================
echo English With Lizzy is starting!
echo ===========================================
echo.
echo You can close this window.
timeout /t 5 >nul
exit