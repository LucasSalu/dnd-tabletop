export interface Character {
  id: string
  name: string
  class: 'barbarian' | 'wizard' | 'paladin' | 'rogue' | 'cleric'
  hp: number
  maxHp: number
  ac: number
  level: number
  position: Position
}

export interface Position {
  x: number
  y: number
}

export interface Enemy {
  id: string
  name: string
  hp: number
  maxHp: number
  ac: number
  position: Position
}

export interface GameSession {
  id: string
  code: string
  map: GameMap
  players: Character[]
  enemies: Enemy[]
  turn: number
  currentTurn: string // player ID or enemy ID
}

export interface GameMap {
  width: number
  height: number
  tiles: Tile[][]
}

export interface Tile {
  type: 'grass' | 'water' | 'wall' | 'lava'
  passable: boolean
}

export interface DiceRoll {
  dice: string // e.g., "d20", "2d8+3"
  result: number
  timestamp: Date
}

export interface SkillEffect {
  type: 'damage' | 'heal' | 'buff' | 'debuff'
  value: number
  duration: number
}
