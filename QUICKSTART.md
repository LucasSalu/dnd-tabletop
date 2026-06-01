# D&D Tabletop RPG - Quick Start Guide

## 🚀 Start Here

### Option 1: Using Docker Compose (Recommended)
```bash
# Clone and enter directory
cd dnd-tabletop

# Copy environment variables
cp .env.example .env

# Start all services
docker-compose up --build

# Access:
# - Frontend: http://localhost:5173
# - Backend API: http://localhost:8080/api
# - Database: localhost:5432
```

### Option 2: Local Development

#### Backend Setup
```bash
# Install Java 21
# https://adoptium.net/

# Navigate to backend
cd backend

# Build
mvn clean install

# Run
mvn spring-boot:run
```

#### Frontend Setup
```bash
# Install Node.js 21
# https://nodejs.org/

# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

#### Database Setup
```bash
# Install PostgreSQL 16
# https://www.postgresql.org/download/

# Create database
createdb tabletop

# Create user
createuser -P postgres
```

---

## 📝 First Steps

1. **Create GitHub Account** (if not already done)
   - Go to https://github.com/join
   - Create account

2. **Setup GitHub Student Pack**
   - Go to https://education.github.com/pack
   - Verify student status
   - Claim benefits (AWS Educate, Vercel, Namecheap, etc.)

3. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/dnd-tabletop.git
   cd dnd-tabletop
   ```

4. **Setup IDE**
   - Backend: IntelliJ IDEA or VS Code + Java extensions
   - Frontend: VS Code with Volar extension

5. **Run Local Dev**
   ```bash
   docker-compose up
   ```

---

## 🔧 Configuration

### Environment Variables (.env)

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tabletop
DB_USER=postgres
DB_PASSWORD=postgres

# Server
SERVER_PORT=8080
FRONTEND_PORT=5173

# Spring
SPRING_PROFILES_ACTIVE=dev
```

---

## 📚 Project Structure

```
dnd-tabletop/
├── backend/          # Spring Boot REST API
├── frontend/         # Vue 3 SPA
├── shared/          # Shared types
├── infra/           # Deployment configs
├── docs/            # Documentation
└── docker-compose.yml
```

---

## ✅ Verification Checklist

- [ ] Docker is installed and running
- [ ] Docker Compose is working
- [ ] Frontend loads at http://localhost:5173
- [ ] Backend responds at http://localhost:8080/api/health
- [ ] Database is running on port 5432
- [ ] IDE is configured correctly
- [ ] Git is configured with your credentials

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5173
lsof -i :5173

# Kill process
kill -9 <PID>
```

### Database Connection Error
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT 1"

# Check connection string in docker-compose.yml
```

### Node Modules Issues
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Maven Build Error
```bash
cd backend
mvn clean install -U
```

---

## 🎮 Next Steps

1. Read [Backend Architecture](../docs/BACKEND.md)
2. Read [Frontend Architecture](../docs/FRONTEND.md)
3. Explore existing code
4. Pick a feature from roadmap
5. Create feature branch: `git checkout -b feature/your-feature`
6. Make changes and test locally
7. Push and create PR

---

## 💡 Tips

- Use `docker-compose logs -f` to see real-time logs
- Frontend hot-reloads on file changes
- Backend hot-reloads with maven
- Check `.github/copilot-instructions.md` for coding guidelines
- Run `npm run type-check` before committing

---

## 🆘 Need Help?

- Read README.md for full documentation
- Check CONTRIBUTING.md for guidelines
- Open an issue on GitHub
- Join Discord community

**Happy developing! 🚀**
