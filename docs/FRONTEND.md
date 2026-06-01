# Frontend Architecture

## Overview

The frontend is built with Vue 3 + Vite, using TypeScript for type safety and Pinia for state management.

## Core Components

### Pages
- `SessionLobby.vue` - Join or create sessions
- `CharacterCreation.vue` - Create/select characters
- `GameBoard.vue` - Main game interface
- `DiceRoller.vue` - Dice rolling UI

### Components
- `GridMap.vue` - Render game map
- `CharacterCard.vue` - Display character stats
- `CombatLog.vue` - Show battle events
- `InventoryPanel.vue` - Character inventory

### Stores (Pinia)
- `game` - Global game state
- `character` - Current character state
- `map` - Map and grid state
- `combat` - Combat state

### Hooks
- `useSocket()` - WebSocket connection management
- `useGameEngine()` - Game logic orchestration
- `useKeyboard()` - Keyboard input handling

### Types
- `Character` - Player character interface
- `GameSession` - Session interface
- `GameMap` - Map interface
- `GameEvent` - Event interface

## State Management (Pinia)

```typescript
// Store structure
export const useGameStore = defineStore('game', () => {
  const sessionId = ref<string>()
  const isConnected = ref(false)
  const players = ref<Character[]>([])
  const enemies = ref<Enemy[]>([])
  const currentTurn = ref<string>()
  
  // Methods
  const connect = (sessionCode: string) => { ... }
  const moveCharacter = (id: string, x: number, y: number) => { ... }
  const rollDice = (dice: string) => { ... }
})
```

## Real-Time Communication

### Socket.IO Events

**Client → Server:**
- `player:connect` - Player joins session
- `player:move` - Player moves on map
- `player:attack` - Player attacks
- `player:skill` - Player uses skill

**Server → Client:**
- `game:state` - Full game state
- `game:update` - Incremental update
- `combat:result` - Attack result
- `map:update` - Map changed

## Performance Optimizations

- Code splitting (vendor bundle)
- Lazy loading routes
- Image optimization
- CSS minification
- WebSocket message batching

## Development

```bash
# Development server
npm run dev

# Build production
npm run build

# Preview build
npm run preview

# Type check
npm run type-check

# Lint
npm run lint
```
