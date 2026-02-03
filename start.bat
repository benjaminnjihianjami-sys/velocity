@echo off
echo.
echo ========================================
echo   Velocity - Quick Setup
echo ========================================
echo.

echo Checking if dependencies are installed...
if not exist "node_modules" (
    echo Dependencies not found. Installing...
    call npm install --no-audit --no-fund
    if errorlevel 1 (
        echo.
        echo [ERROR] Installation failed. Please run: npm install
        pause
        exit /b 1
    )
) else (
    echo Dependencies already installed!
)

echo.
echo ========================================
echo   BEFORE RUNNING: Update .env.local
echo ========================================
echo.
echo 1. Get MongoDB connection string from MongoDB Atlas
echo 2. Generate secret: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
echo 3. Update .env.local with both values
echo.
pause

echo.
echo Starting development server...
call npm run dev
