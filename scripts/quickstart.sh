#!/bin/bash

# Quick Start Script - AI Food Recognition
# Starts all services quickly

echo "íº€ Starting AI Food Recognition App..."

# Start MongoDB in background (if available)
if command -v mongod &> /dev/null; then
    echo "í³Š Starting MongoDB..."
    mongod --fork --logpath /tmp/mongodb.log
fi

# Start Backend
echo "í´§ Starting Backend Server..."
cd backend
source venv/bin/activate 2>/dev/null || . venv/Scripts/activate 2>/dev/null
python run.py &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 5

# Start Frontend
echo "í¾¨ Starting Frontend Server..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "âœ… Application Started!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
