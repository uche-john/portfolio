<template>
  <div class="h-screen flex bg-gray-100 overflow-hidden font-sans text-gray-900">
    
    <NavBar 
      class="hidden md:flex" 
      :isCollapsed="isCollapsed" 
      @toggleCollapse="isCollapsed = !isCollapsed" 
    />

    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-50 flex md:hidden">
      <div class="fixed inset-0 bg-black/40 backdrop-blur-sm" @click="isMobileMenuOpen = false"></div>
      <NavBar 
        class="relative" 
        :isCollapsed="false" 
        @closeMobile="isMobileMenuOpen = false" 
      />
    </div>

    <main class="flex-1 flex flex-col min-w-0 overflow-hidden">
      
      <header class="h-16 flex items-center px-6 shrink-0 md:hidden">
        <button @click="isMobileMenuOpen = true" class="p-2 hover:bg-gray-200 rounded-lg">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
        </button>
      </header>

      <div class="flex-1 p-4 md:p-6 overflow-hidden">
        <div class="h-full  overflow-y-auto">
          <RouterView />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'

const isMobileMenuOpen = ref(false)
const isCollapsed = ref(false)
</script>