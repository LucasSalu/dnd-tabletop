# Backend Architecture

## Overview

The backend is built with Spring Boot 3.3, following a modular, event-driven architecture designed for extensibility and scalability.

## Core Modules

### 1. Game Module (`modules/game`)
Manages game sessions, player state, and turn order.

**Key Classes:**
- `GameSession` - Represents an active game session
- `GameSessionService` - Manages session lifecycle
- `TurnManager` - Handles turn order and initiative

### 2. Combat Module (`modules/combat`)
Handles combat mechanics, attacks, and damage calculations.

**Key Classes:**
- `CombatEngine` - Core combat logic
- `AttackResolver` - Calculates hit/miss and damage
- `DamageCalculator` - Applies damage and effects

### 3. Skills Module (`modules/skills`)
Manages character abilities and special skills.

**Key Classes:**
- `Skill` - Base skill class
- `SkillRegistry` - Central registry for all skills
- `SkillExecutor` - Executes skill effects

### 4. Map Module (`modules/map`)
Handles map rendering, pathfinding, and movement validation.

**Key Classes:**
- `Map` - Represents the game map
- `Tile` - Individual grid cell
- `PathFinder` - A* pathfinding algorithm
- `MovementValidator` - Validates legal moves

### 5. Events Module (`modules/events`)
Implements the event bus pattern for loose coupling between modules.

**Key Classes:**
- `GameEvent` - Base event class
- `EventBus` - Central publish-subscribe event system
- `Event*Listener` - Module-specific listeners

### 6. Auth Module (`modules/auth`)
Handles authentication and authorization.

## Event-Driven Architecture

All modules communicate through the EventBus, enabling:
- Loose coupling between modules
- Easy addition of new features
- Audit trail of all game events

### Event Flow Example

```
Player A attacks Enemy B
    ↓
Frontend sends AttackCommand via REST/WebSocket
    ↓
CombatController validates and publishes PlayerAttackedEvent
    ↓
EventBus notifies all listeners:
  - CombatEngine calculates damage
  - DamageEvent published
  - Map updates for animations
  - GameSession broadcasts to all players
    ↓
Players receive attack result in real-time
```

## API Endpoints

See [API Documentation](./API.md)

## Database Schema

- `game_sessions` - Active game sessions
- `players` - Player characters
- `enemies` - Enemy NPCs
- `game_events` - Audit log of all events
- `maps` - Saved map configurations

## Deployment

Run with Docker:
```bash
docker build -t dnd-backend .
docker run -p 8080:8080 -e DB_URL=jdbc:postgresql://... dnd-backend
```
