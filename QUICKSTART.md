# 🚀 Quick Start Guide

Get the AI Companion up and running in 3 simple steps!

## ⚡ Fast Setup (2 minutes)

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

### Step 2: Start Development Servers

```bash
# From project root
./scripts/start-dev.sh
```

### Step 3: Open Browser

Visit: **http://localhost:3000**

That's it! 🎉

---

## 📖 Manual Setup (Alternative)

If you prefer to start servers manually:

### Terminal 1: Avatar Engine

```bash
cd avatar-engine
python3 -m http.server 8080
```

### Terminal 2: Frontend

```bash
cd frontend
npm run dev
```

---

## 🎮 Using the Application

1. **Wait 3 seconds** for audio initialization
2. **Type a message** in the chat input
3. **Press Enter** or click Send
4. **Watch Julia** speak the AI response! 🎭

---

## 🛑 Stopping Servers

### Using Script

```bash
./scripts/stop-dev.sh
```

### Manual

Press `Ctrl+C` in both terminal windows

---

## ✅ Verification Checklist

Before starting, ensure:

- [ ] Node.js 18+ installed (`node --version`)
- [ ] Python 3.7+ installed (`python3 --version`)
- [ ] Ports 3000 and 8080 are free
- [ ] Modern browser (Chrome/Firefox/Safari)

---

## 🐛 Common Issues

### Port Already in Use

```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installed

```bash
cd frontend
npm install
```

### Audio Not Playing

- Click anywhere on the page
- Check browser console for errors
- Ensure both servers are running

---

## 📊 System Requirements

- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 600MB for project
- **Network**: Internet connection for Gemini API
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+

---

## 🎯 Next Steps

After successful setup:

1. Read `README.md` for full documentation
2. Check `docs/PROJECT_STRUCTURE.md` for architecture
3. Explore `frontend/docs/` for customization
4. Review `docs/OPTIMIZATION.md` for performance tips

---

**Happy coding! 🚀**
