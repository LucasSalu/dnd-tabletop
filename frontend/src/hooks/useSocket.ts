import { ref } from 'vue'
import { io, Socket } from 'socket.io-client'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080'
let socket: Socket | null = null

export function useSocket() {
  const isConnected = ref(false)

  const connect = (sessionId: string) => {
    socket = io(`${apiUrl}`, {
      path: '/api/socket.io',
      query: { sessionId }
    })

    socket.on('connect', () => {
      isConnected.value = true
      console.log('Socket connected')
    })

    socket.on('disconnect', () => {
      isConnected.value = false
      console.log('Socket disconnected')
    })

    socket.on('error', (error) => {
      console.error('Socket error:', error)
    })
  }

  const disconnect = () => {
    if (socket) {
      socket.disconnect()
      isConnected.value = false
    }
  }

  const emit = (event: string, data: any) => {
    if (socket && isConnected.value) {
      socket.emit(event, data)
    }
  }

  const on = (event: string, callback: (data: any) => void) => {
    if (socket) {
      socket.on(event, callback)
    }
  }

  return {
    isConnected,
    connect,
    disconnect,
    emit,
    on
  }
}
