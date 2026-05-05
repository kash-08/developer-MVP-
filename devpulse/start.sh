#!/bin/bash
# Run both backend and frontend concurrently

echo ""
echo "  ⬡  DevPulse — starting up"
echo ""

# Install backend deps
echo "[1/4] Installing backend dependencies..."
cd backend && npm install --silent
cd ..

# Install frontend deps
echo "[2/4] Installing frontend dependencies..."
cd frontend && npm install --silent
cd ..

echo "[3/4] Starting backend on http://localhost:4000 ..."
cd backend && npm start &
BACKEND_PID=$!
cd ..

sleep 1

echo "[4/4] Starting frontend on http://localhost:3000 ..."
cd frontend && npm start

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
