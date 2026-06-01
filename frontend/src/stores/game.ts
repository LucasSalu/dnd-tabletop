import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGameStore = defineStore('game', () => {
  const sessionId = ref<string | null>(null)
  const isConnected = ref(false)
  const players = ref([])
  const currentPlayer = ref(null)

  const connect = async (sessionCode: string) => {
    try {
      // TODO: Connect to backend WebSocket
      isConnected.value = true
      sessionId.value = sessionCode
    } catch (error) {
      console.error('Connection error:', error)
    }
  }

  const disconnect = () => {
    isConnected.value = false
    sessionId.value = null
  }

  return {
    sessionId,
    isConnected,
    players,
    currentPlayer,
    connect,
    disconnect
  }
})
