# Sprint 01 Planning - D&D Tabletop RPG MVP

**Sprint:** 01

**Duração:** 2026-06-03 até 2026-06-09 (1 semana)

**Status:** Planning

**Goal:** Ter algo rodando em Codespaces + primeira feature implementada

---

## 🎯 Sprint Goal

- ✅ Projeto rodando em GitHub Codespaces
- ✅ Frontend renderiza grid 8x8
- ✅ Backend responde em API health check
- ✅ WebSocket conecta

---

## 🧠 B - BRAINSTORM

Ideias para Sprint 1:

- [ ] Frontend: Grid simples renderizando
- [ ] Backend: GameSession entity
- [ ] Backend: REST endpoints CRUD
- [ ] WebSocket: Conexão básica
- [ ] Docker: Tudo rodando junto
- [ ] Documentação: Setup Codespaces

---

## 🗺️ M - MAP: Backlog

### Must Have (P0)
- [ ] **Backend: GameSession Model** (Est: 2h)
  - Entity com campos básicos
  - JPA mapping
  - Tests unitários
  
- [ ] **Backend: REST API - Create/Get Session** (Est: 3h)
  - POST /api/sessions
  - GET /api/sessions/{id}
  - Error handling
  - Tests

- [ ] **Frontend: Grid Component** (Est: 3h)
  - Render grid 8x8
  - Vue component
  - Tailwind styling
  - State management

- [ ] **WebSocket: Basic Connection** (Est: 2h)
  - Spring WebSocket config
  - Client connect
  - Emit/listen events

### Should Have (P1)
- [ ] **Docker: Fix e testar** (Est: 2h)
- [ ] **Documentação: Codespaces setup** (Est: 1h)

**Total Estimado:** 13h

---

## 🔍 A - ANALYZE

**Capacidade:** Lucas (40h/semana) = 40h

**Velocity Sprint 0:** 0h (primeira sprint)

**Prognóstico:** 13h/40h = 32% utilização (conservador)

**Alerta:** Nenhum

---

## ✅ D - DECIDE

### Sprint Backlog Final

1. [ ] **Backend - GameSession Entity** (2h) - @LucasSalu
   - Create: `src/main/java/com/dnd/tabletop/modules/game/entity/GameSession.java`
   - Tests: Create unit tests
   - Commit: `feat: add GameSession entity`

2. [ ] **Backend - Session REST API** (3h) - @LucasSalu
   - Create: `GameSessionController`
   - Create: `GameSessionService`
   - Tests: Integration tests
   - Commit: `feat: add session REST endpoints`

3. [ ] **Frontend - Grid Component** (3h) - @LucasSalu
   - Create: `src/components/GameGrid.vue`
   - Create: `src/stores/gridStore.ts`
   - Tests: Component tests
   - Commit: `feat: add grid component`

4. [ ] **WebSocket - Basic Setup** (2h) - @LucasSalu
   - Extend: `WebSocketConfig.java`
   - Create: `GameWebSocketHandler`
   - Create: `useWebSocket.ts` hook
   - Tests: Connection tests
   - Commit: `feat: add websocket basic setup`

5. [ ] **DevOps - Verify Docker Setup** (1h) - @LucasSalu
   - Test: `docker-compose up` works
   - Fix: Any issues
   - Commit: `fix: docker-compose setup`

6. [ ] **Documentation - Codespaces Guide** (1h) - @LucasSalu
   - Update: `QUICKSTART.md`
   - Add: Codespaces instructions
   - Commit: `docs: add codespaces setup guide`

---

## 🏁 Definition of Done

- [ ] Código escrito com padrão do projeto
- [ ] Tests escritos (min 80% coverage)
- [ ] Code review feito
- [ ] Merged em main
- [ ] Documentação atualizada
- [ ] Funcionando localmente E em Codespaces

---

## 📚 Referências

- [Decision: Use Codespaces](../decisions/0001-use-codespaces-for-development.md)
- [Dev Container Config](.devcontainer/devcontainer.json)
- [Project README](../../README.md)
