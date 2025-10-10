#!/bin/bash

# 🚀 AI Companion - Development Startup Script
# This script starts both the frontend and avatar engine servers

echo "🚀 Starting AI Companion Development Servers..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo -e "${YELLOW}⚠️  Python 3 is not installed. Please install Python 3.7+${NC}"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js is not installed. Please install Node.js 18+${NC}"
    exit 1
fi

# Check if npm dependencies are installed
if [ ! -d "$PROJECT_ROOT/frontend/node_modules" ]; then
    echo -e "${YELLOW}📦 Installing frontend dependencies...${NC}"
    cd "$PROJECT_ROOT/frontend" && npm install
    if [ $? -ne 0 ]; then
        echo -e "${YELLOW}⚠️  Failed to install dependencies${NC}"
        exit 1
    fi
fi

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}🛑 Stopping servers...${NC}"
    kill $AVATAR_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start Avatar Engine (Python HTTP Server)
echo -e "${BLUE}🎭 Starting Avatar Engine on http://localhost:8080${NC}"
cd "$PROJECT_ROOT/avatar-engine"
python3 -m http.server 8080 > /dev/null 2>&1 &
AVATAR_PID=$!

# Wait a moment for the server to start
sleep 2

# Start Frontend (Vite Dev Server)
echo -e "${BLUE}💻 Starting Frontend on http://localhost:3000${NC}"
cd "$PROJECT_ROOT/frontend"
npm run dev &
FRONTEND_PID=$!

# Wait for frontend to be ready
sleep 3

echo ""
echo -e "${GREEN}✅ Both servers are running!${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "  ${GREEN}🌐 Open your browser:${NC}"
echo -e "     ${BLUE}http://localhost:3000${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "  Avatar Engine: ${GREEN}✓${NC} Port 8080"
echo -e "  Frontend:      ${GREEN}✓${NC} Port 3000"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop both servers${NC}"
echo ""

# Wait for processes
wait $AVATAR_PID $FRONTEND_PID
