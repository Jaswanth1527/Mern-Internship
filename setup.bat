@echo off
echo Installing Backend Dependencies...
cd backend
npm install
echo.

echo Installing Frontend Dependencies...
cd ..\frontend
npm install
echo.

echo Setup Complete!
echo.
echo To start the application:
echo 1. Start backend: cd backend && npm start
echo 2. Start frontend: cd frontend && npm start
echo.
echo Don't forget to:
echo 1. Create MongoDB Atlas cluster
echo 2. Update backend/.env with your MongoDB connection string
pause