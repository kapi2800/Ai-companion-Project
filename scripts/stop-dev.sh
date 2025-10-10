#!/bin/bash

# 🛑 AI Companion - Stop Development Servers Script
# This script stops both the frontend and avatar engine servers

echo "🛑 Stopping AI Companion Development Servers..."

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m' # No Color

# Stop Avatar Engine (Port 8080)
AVATAR_PID=$(lsof -ti:8080)
if [ ! -z "$AVATAR_PID" ]; then
    kill -9 $AVATAR_PID 2>/dev/null
    echo -e "${GREEN}✓${NC} Stopped Avatar Engine (Port 8080)"
else
    echo -e "  Avatar Engine is not running"
fi

# Stop Frontend (Port 3000)
FRONTEND_PID=$(lsof -ti:3000)
if [ ! -z "$FRONTEND_PID" ]; then
    kill -9 $FRONTEND_PID 2>/dev/null
    echo -e "${GREEN}✓${NC} Stopped Frontend (Port 3000)"
else
    echo -e "  Frontend is not running"
fi

echo ""
echo -e "${GREEN}✅ All servers stopped!${NC}"
