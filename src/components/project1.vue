<script>
export default {
  props: ['ProjectName', 'summary', 'src']
}
</script>

<template>
  <div class="flex flex-col md:flex-row gap-6 hover:bg-gray-50 p-4 md:p-6 transition-all duration-300 rounded-2xl group border border-transparent hover:border-gray-100">
    
    <div class="w-full md:w-72 shrink-0 overflow-hidden rounded-xl bg-gray-100 shadow-sm">
      <img 
        :src="src || '../assets/cabwire.png'" 
        :alt="ProjectName" 
        class="w-full h-48 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
      >
    </div>

    <div class="flex flex-col justify-center">
      <h3 class="text-xl md:text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors">
        {{ ProjectName }}
      </h3>
      
      <p class="mt-3 text-gray-500 leading-relaxed text-sm md:text-base">
        {{ summary }}
      </p>

      <div class="flex flex-wrap gap-2 mt-5">
        <span v-for="tech in ['Vue', 'Tailwind', 'Laravel', 'Vite']" :key="tech"
          class="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold tracking-wider uppercase">
          {{ tech }}
        </span>
      </div>
    </div>
  </div>
</template>