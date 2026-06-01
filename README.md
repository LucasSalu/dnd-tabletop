# D&D Tabletop RPG Platform

A real-time multiplayer D&D tabletop RPG platform built with modern technologies. Designed for collaborative gameplay with DM control, player synchronization, and a focus on simple yet engaging mechanics.

**🎮 Current Version:** v0.1.0 (MVP)

---

## 📋 Features

### MVP (v0.1)
- ✅ Real-time synchronization via WebSocket
- ✅ Grid-based tactical map
- ✅ Character movement and positioning
- ✅ Basic combat system with dice rolls
- ✅ 5 character classes (Barbarian, Wizard, Paladin, Rogue, Cleric)
- ✅ DM controls for enemies and scenario management
- ✅ Health and status tracking
- ✅ Persistent session storage

### Roadmap (Future)
- [ ] Advanced skill system with cooldowns
- [ ] Inventory and equipment management
- [ ] Experience and leveling system
- [ ] Environmental effects and hazards
- [ ] NPC interactions
- [ ] Campaign persistence
- [ ] Mobile-optimized UI

---

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 21+ (for local frontend development)
- Java 21+ (for local backend development)
- PostgreSQL 16+ (for production)

### Local Development

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/dnd-tabletop.git
cd dnd-tabletop
```

2. **Start services with Docker Compose:**
```bash
docker-compose up --build
```

3. **Access the application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080/api
- Database: localhost:5432

### Manual Development Setup

#### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 🏗️ Project Structure

```
dnd-tabletop/
├── backend/                 # Spring Boot REST API & WebSocket
│   ├── src/main/java/...   # Game engine modules
│   │   ├── modules/
│   │   │   ├── game/       # Core game logic
│   │   │   ├── combat/     # Combat system
│   │   │   ├── skills/     # Skills registry
│   │   │   ├── map/        # Map system
│   │   │   └── events/     # Event bus
│   │   └── config/
│   ├── pom.xml             # Maven configuration
│   └── Dockerfile
│
├── frontend/               # Vue 3 + Vite SPA
│   ├── src/
│   │   ├── components/     # Reusable Vue components
│   │   ├── pages/          # Page components
│   │   ├── stores/         # Pinia state management
│   │   ├── hooks/          # Custom Vue hooks
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Helper functions
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── Dockerfile
│
├── shared/                 # Shared types & utilities
│   └── types.ts
│
├── infra/                  # Infrastructure & deployment
│   ├── aws/                # AWS Educate setup
│   ├── docker/             # Docker configurations
│   └── kubernetes/         # K8s manifests (future)
│
├── .github/
│   └── workflows/          # GitHub Actions CI/CD
│       └── ci-cd.yml
│
├── docker-compose.yml      # Local development stack
├── .env.example            # Environment variables template
└── README.md               # This file
```

---

## 📚 Documentation

- [Backend Architecture](./docs/BACKEND.md)
- [Frontend Architecture](./docs/FRONTEND.md)
- [API Documentation](./docs/API.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guide](./CONTRIBUTING.md)

---

## 🛠️ Tech Stack

### Backend
- **Framework:** Spring Boot 3.3
- **Language:** Java 21
- **Database:** PostgreSQL 16
- **Real-time:** WebSocket (Spring WebSocket)
- **Build Tool:** Maven
- **Container:** Docker

### Frontend
- **Framework:** Vue 3
- **Build Tool:** Vite
- **Language:** TypeScript
- **State Management:** Pinia
- **Styling:** Tailwind CSS
- **Real-time:** Socket.IO client
- **Package Manager:** npm

### DevOps
- **Containerization:** Docker & Docker Compose
- **CI/CD:** GitHub Actions
- **Hosting:** 
  - Backend: AWS Educate (EC2 + RDS)
  - Frontend: Vercel
  - Domain: Namecheap

---

## 🎮 How to Play

### For DMs
1. Create a new session
2. Design the map and place enemies
3. Configure enemy stats
4. Share session code with players
5. Control enemy actions during combat

### For Players
1. Join session with code
2. Create or select your character
3. Move on the map and engage in combat
4. Roll dice for attacks and abilities
5. Coordinate with Discord for roleplay

---

## 🔐 Security

- HTTPS/TLS encryption
- Authentication via JWT tokens
- Rate limiting on API endpoints
- SQL injection prevention (ORM)
- CORS configuration
- Environment variable secrets management

---

## 📊 Performance

- **Response Time:** < 100ms for WebSocket events
- **Map Rendering:** 30 FPS on mobile devices
- **Concurrent Players:** 10+ players per session
- **Database:** Connection pooling with HikariCP
- **Frontend:** Code splitting and lazy loading

---

## 🚢 Deployment

### AWS Educate (Student Plan)
```bash
# Configure AWS credentials
aws configure

# Deploy backend
./infra/aws/deploy-backend.sh

# Deploy frontend
./infra/aws/deploy-frontend.sh
```

### Vercel (Frontend Only)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel
```

See [Deployment Guide](./docs/DEPLOYMENT.md) for detailed instructions.

---

## 🧪 Testing

### Backend
```bash
cd backend
mvn test
```

### Frontend
```bash
cd frontend
npm run test
```

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

---

## 💬 Support

- **Discord:** [Join our server](https://discord.gg/xxx)
- **Issues:** [GitHub Issues](https://github.com/yourusername/dnd-tabletop/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourusername/dnd-tabletop/discussions)

---

## 🙏 Acknowledgments

- D&D 5th Edition rules and mechanics
- Spring Boot and Vue.js communities
- All contributors and testers

**Built with ❤️ for D&D enthusiasts**
