# GitHub Copilot Instructions for D&D Tabletop RPG

This file provides custom instructions for GitHub Copilot when working on this project.

## Project Overview

**Project:** D&D Tabletop RPG Platform
**Type:** Full-Stack Web Application (Multiplayer Real-Time Game)
**Tech Stack:** 
- Backend: Java 21 + Spring Boot 3.3
- Frontend: Vue 3 + TypeScript + Vite
- Database: PostgreSQL 16
- Real-time: WebSocket + Socket.IO
- Deployment: Docker, AWS Educate, Vercel

## Code Style & Standards

### Java Backend
- Use Java 21 features (records, sealed classes, pattern matching when appropriate)
- Follow Spring Boot best practices
- Modular architecture: each module in `com.dnd.tabletop.modules.*`
- Event-driven: use EventBus for inter-module communication
- Annotations: prefer `@Slf4j` (Lombok) for logging
- Naming: `*Service` for business logic, `*Controller` for REST endpoints, `*Event` for events
- Immutability: use records for DTOs when possible

### Vue 3 + TypeScript Frontend
- Use Composition API (not Options API)
- All components in TypeScript with strict mode
- Props: use `defineProps<InterfaceType>()`
- Emits: use `defineEmits<{ event: [data] }>()`
- Stores: use Pinia with `defineStore`
- Imports: use path alias `@` for src directory
- Styling: Tailwind CSS utility classes, avoid inline styles
- File naming: PascalCase for Vue components, camelCase for utilities

### Type Safety
- No `any` types - use specific interfaces or generics
- Enable strict TypeScript checking everywhere
- Use discriminated unions for event types
- Document complex types with JSDoc comments

## Architecture Decisions

### Backend Modules
- **game**: Session management, player state, turn order
- **combat**: Attack resolution, damage calculation, status effects
- **skills**: Skill registry, ability execution, cooldown management
- **map**: Grid logic, pathfinding, terrain effects
- **events**: Event bus, event listeners, async handling
- **auth**: Authentication (JWT), authorization, session tokens

### Real-Time Sync Strategy
- WebSocket for bidirectional communication
- Event sourcing pattern: all state changes are events
- Optimistic updates on client: roll back if server rejects
- Server is authority: client trusts server for conflicts
- Message batching: group multiple events into single message

### State Management
- Pinia stores for local UI state
- Server state via WebSocket updates
- Minimize local computation: defer to backend when possible
- Treat store as read-only after initial load

## Common Patterns

### Adding a New Skill
1. Create `Skill` subclass in `modules/skills`
2. Register in `SkillRegistry`
3. Emit `SkillUsedEvent` from `CombatEngine`
4. Frontend listens to event and updates UI
5. Add tests for execution and effects

### Adding a New REST Endpoint
1. Create `*Controller` with `@RestController`
2. Validate input in `*Request` DTO
3. Call service via `@Autowired`
4. Publish event via `EventBus` for side effects
5. Return `ResponseEntity<*Response>` DTO

### Adding a New Vue Component
1. Create in `src/components/`
2. Define types in `src/types/` if needed
3. Use Pinia store if accessing global state
4. Use `useSocket()` hook for real-time events
5. Emit events with `defineEmits<>()`
6. Document props with JSDoc

## Performance Considerations

- **Backend**: Use connection pooling (HikariCP), lazy load collections
- **Frontend**: Code split by route, lazy load components, cache static assets
- **Database**: Index frequently queried columns, pagination for large results
- **WebSocket**: Batch events (max 10 events per message), throttle rapid updates

## Security Guidelines

- Validate all input on server
- Use parameterized queries (JPA prevents SQL injection)
- JWT for authentication, validate on each request
- CORS: only allow frontend origin
- Rate limiting: max 100 requests/minute per IP
- Never log sensitive data (passwords, tokens)

## Testing Requirements

- **Backend**: Minimum 80% code coverage, use JUnit 5 + Mockito
- **Frontend**: Unit tests for complex logic, E2E tests for user flows
- **Coverage**: Important paths: combat calculations, movement validation, state synchronization

## Common Mistakes to Avoid

1. ❌ Using mutable shared state in services
2. ❌ Publishing events without proper serialization
3. ❌ Blocking threads in WebSocket handlers
4. ❌ Direct DOM manipulation in Vue (always use v-model, refs)
5. ❌ Skipping type definitions in TypeScript (no implicit any)
6. ❌ Committing `.env` files with secrets
7. ❌ Direct database queries without ORM

## File Organization Rules

**Backend**
- Sources: `src/main/java/com/dnd/tabletop/modules/*/`
- Tests: `src/test/java/com/dnd/tabletop/*/`
- Resources: `src/main/resources/`
- Never put business logic in controllers

**Frontend**
- Components: `src/components/` (PascalCase.vue)
- Pages: `src/pages/` (PascalCase.vue)
- Stores: `src/stores/` (camelCase.ts)
- Hooks: `src/hooks/` (useXxx.ts)
- Utils: `src/utils/` (camelCase.ts)
- Types: `src/types/` (camelCase.ts)

## Development Workflow

1. Create feature branch: `git checkout -b feature/description`
2. Follow code style guidelines
3. Write tests alongside features
4. Test locally: `docker-compose up`
5. Run linter: `npm run lint` / `mvn clean package`
6. Commit with conventional commits
7. Push and create PR with clear description

## Useful Commands

```bash
# Local development
docker-compose up --build

# Backend
cd backend
mvn clean install
mvn spring-boot:run
mvn test

# Frontend
cd frontend
npm install
npm run dev
npm run build
npm run lint
npm run type-check

# Production build
docker build -t dnd-backend ./backend
docker build -t dnd-frontend ./frontend
docker-compose -f docker-compose.prod.yml up
```

## Documentation

- Add JSDoc/KDoc comments to public methods
- Update README.md for major changes
- Keep API.md in sync with endpoint changes
- Document new modules in architecture guide
- Include examples for complex features

## Contact & Help

- Check existing documentation first
- Review similar code patterns in codebase
- Ask in PR comments for clarification
- Reference GitHub issues for context
