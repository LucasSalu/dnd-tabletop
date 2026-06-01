<script setup lang="ts">
import { onMounted } from 'vue'
import { useGameStore } from '@/stores/game'

const gameStore = useGameStore()

onMounted(() => {
  console.log('App mounted')
  // Initialize game connection
})
</script>

<template>
  <div id="app" class="min-h-screen bg-gray-900 text-white">
    <header class="bg-gray-800 border-b border-gray-700 p-4">
      <h1 class="text-2xl font-bold">D&D Tabletop RPG</h1>
    </header>
    <main class="p-4">
      <div class="text-center py-12">
        <p class="text-xl text-gray-400">Welcome to D&D Tabletop RPG Platform</p>
        <p class="text-sm text-gray-500 mt-2">v0.1.0 - MVP</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
#app {
  font-family: system-ui, -apple-system, sans-serif;
}
</style>
