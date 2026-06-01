# GitHub Codespaces Setup Guide

🎉 **Zero-setup development environment in the cloud!**

---

## ⚡ Quick Start (2 minutes)

### 1. Open Codespaces
```
GitHub → Code → Codespaces → Create codespace on main
```

Wait 3-5 minutes for setup...

### 2. Access Your Environment
```
Frontend:  http://localhost:5173
Backend:   http://localhost:8080/api
Database:  localhost:5432 (internal)
```

### 3. You're Ready!
```bash
# Frontend auto-reloads on file changes
# Edit and save - it updates instantly

# To see logs:
# Terminal → npm run dev (frontend logs)
```

---

## 🎮 Development

### Edit Frontend
```bash
# Frontend is already running
# Edit files in: src/

# Changes auto-reload at http://localhost:5173
```

### Edit Backend
```bash
# Open new terminal in Codespaces
# Terminal → New Terminal

cd backend
mvn spring-boot:run

# Changes require restart (or hot reload if configured)
```

### Edit Database
```bash
# Database runs in container
# Connect with:
#   Host: localhost
#   Port: 5432
#   User: postgres
#   Pass: postgres
#   DB: tabletop

# Use: DBeaver, pgAdmin, or psql
```

---

## 📁 Project Structure

```
/workspace/
├── frontend/        # Vue 3 + Vite
├── backend/         # Spring Boot Java
├── .bmad/          # BMAD methodology docs
├── .devcontainer/  # Codespaces config
└── docker-compose.yml
```

---

## 🛠️ Troubleshooting

### Ports Not Accessible?
```bash
# Check port forwarding
# Codespaces → Ports tab
# Should see:
# - 5173 (Frontend)
# - 8080 (Backend)
# - 5432 (Database)
```

### Frontend Not Updating?
```bash
# Stop and restart
Ctrl+C in terminal
npm run dev
```

### Backend Not Starting?
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Database Connection Error?
```bash
# Verify database is running
docker-compose ps

# Restart if needed
docker-compose restart postgres
```

---

## 💡 Pro Tips

### Performance
- Codespaces are fast for development
- Cold starts: ~3-5 min
- Hot reload: <1 sec

### Commits
```bash
# Git is pre-configured
git add .
git commit -m "feat: your feature"
git push
```

### Terminal Shortcuts
```bash
# New terminal: Ctrl+Shift+`
# Kill terminal: Type exit
# Split terminal: Ctrl+Shift+\
```

---

## 🚀 Deploy from Codespaces

### Frontend to Vercel
```bash
cd frontend
npm run build
# Or use GitHub Actions (auto on push)
```

### Backend to AWS
```bash
cd backend
mvn clean package
# Docker image auto-built by GitHub Actions
```

---

## 📚 Documentation

- [Project README](../README.md)
- [BMAD Methodology](.bmad/)
- [Sprint Planning](.bmad/sprints/)
- [Architecture](docs/ARCHITECTURE.md)

---

## 🆘 Need Help?

1. Check [QUICKSTART.md](../QUICKSTART.md)
2. Read [CONTRIBUTING.md](../CONTRIBUTING.md)
3. Open an issue on GitHub
4. Check decision records in [.bmad/decisions/](.bmad/decisions/)

---

**Happy coding! 🎮**
