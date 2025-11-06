@echo off
REM AI Food Recognition - Windows Setup Script
echo ========================================================
echo   AI FOOD RECOGNITION - WINDOWS SETUP v1.0.0
echo   Smart Cooking Assistant Setup Automation
echo ========================================================
echo.

REM Check Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed
    exit /b 1
) else (
    echo [OK] Node.js installed
)

REM Check Python
where python >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed
    exit /b 1
) else (
    echo [OK] Python installed
)

REM Check MongoDB
where mongod >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] MongoDB not found
) else (
    echo [OK] MongoDB installed
)

echo.
echo ========================================================
echo   SETTING UP FRONTEND
echo ========================================================
cd frontend
echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install frontend dependencies
    exit /b 1
)

REM Create .env if not exists
if not exist .env (
    echo REACT_APP_API_URL=http://localhost:5000/api > .env
    echo REACT_APP_NAME=AI Food Recognition >> .env
    echo [OK] Frontend .env created
)

cd ..

echo.
echo ========================================================
echo   SETTING UP BACKEND
echo ========================================================
cd backend

echo Creating Python virtual environment...
python -m venv venv

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Upgrading pip...
python -m pip install --upgrade pip

echo Installing backend dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies
    exit /b 1
)

REM Create .env if not exists
if not exist .env (
    echo FLASK_APP=run.py > .env
    echo FLASK_ENV=development >> .env
    echo SECRET_KEY=dev-secret-key-change-in-production >> .env
    echo MONGODB_URI=mongodb://localhost:27017/ >> .env
    echo DATABASE_NAME=ai_food_db >> .env
    echo UPLOAD_FOLDER=uploads >> .env
    echo MAX_CONTENT_LENGTH=16777216 >> .env
    echo MODEL_PATH=ml_models/food_model.h5 >> .env
    echo [OK] Backend .env created
)

REM Create directories
if not exist uploads mkdir uploads
if not exist ml_models mkdir ml_models
if not exist data mkdir data

cd ..

echo.
echo ========================================================
echo   SETUP COMPLETED SUCCESSFULLY!
echo ========================================================
echo.
echo Next Steps:
echo.
echo 1. Start MongoDB:
echo    mongod --dbpath=C:\data\db
echo.
echo 2. Start Backend (in new terminal):
echo    cd backend
echo    venv\Scripts\activate
echo    python run.py
echo.
echo 3. Start Frontend (in new terminal):
echo    cd frontend
echo    npm start
echo.
echo 4. Access Application:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:5000
echo.
pause
