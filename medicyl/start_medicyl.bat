@echo off
echo =========================================
echo       Starting Medicyl Platform...
echo =========================================

echo.
echo [1/3] Starting Ganache (Local Blockchain) in a new window...
start "Ganache Local Blockchain" cmd /c "npx ganache --port 8545"

echo Waiting 5 seconds for Ganache to initialize...
timeout /t 5 /nobreak > nul

echo.
echo [2/3] Deploying Smart Contracts...
node deploy_local.js

echo.
echo [3/3] Starting the Express Server...
npm start

pause
