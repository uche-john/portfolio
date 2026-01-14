<template>
  <aside 
    class="bg-gray-200 shrink-0 flex flex-col transition-all duration-300 ease-in-out h-full border-r border-gray-300 relative"
    :class="[isCollapsed ? 'md:w-20' : 'md:w-64 w-64']"
  >
    <section class="px-4 py-5 flex items-center justify-between mt-5 overflow-hidden group">
      <div class="flex items-center gap-3">
        <img 
          src="../assets/pp.png" 
          class="rounded-2xl border-2 border-blue-600 shrink-0 transition-all duration-300 group-hover:border-blue-500" 
          :class="isCollapsed ? 'w-10 h-10' : 'w-14 h-14'" 
          @click="ProfileIsVisible = true"
        />
        <div v-if="!isCollapsed" class="whitespace-nowrap transition-opacity duration-300">
          <h1 class="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">John</h1>
          <p class="text-gray-500 text-sm font-medium"> The Developer</p>
        </div>
      </div>

      <button 
        v-if="!isCollapsed"
        @click="$emit('toggleCollapse')" 
        class="hidden md:flex items-center justify-center p-2 hover:bg-gray-300/60 rounded-lg text-gray-400 hover:text-gray-900 transition-all active:scale-90"
      >
        <font-awesome-icon 
          icon="chevron-left" 
          class="text-sm transition-transform duration-300 group-hover:-translate-x-1" 
        />
      </button>
    </section>

    <button 
      v-if="isCollapsed"
      @click="$emit('toggleCollapse')"
      class="hidden md:flex mx-auto mt-2 p-2 hover:bg-gray-300/60 rounded-lg text-gray-600 transition-all rotate-180 hover:text-blue-600"
    >
      <font-awesome-icon icon="chevron-left" class="text-sm transition-transform group-hover:translate-x-1" />
    </button>

    <nav class="mt-8 px-4 space-y-2 text-gray-400">
  <RouterLink
    v-for="link in navLinks"
    :key="link.name"
    :to="link.to"
    @click="$emit('closeMobile')" 
    class="group relative flex items-center py-2.5 px-3 rounded-xl transition-all duration-300 hover:bg-gray-300/40"
    active-class="bg-white text-blue-600 font-semibold border border-gray-200 shadow-sm is-active"
  >
    <div class="absolute left-0 w-1 h-6 bg-blue-600 rounded-r-full opacity-0 transition-all duration-300 group-[.is-active]:opacity-100"></div>

    <font-awesome-icon 
      :icon="link.icon" 
      class="text-lg shrink-0 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 group-[.is-active]:text-blue-600" 
    />
    
    <span v-if="!isCollapsed" class="ml-3 whitespace-nowrap transition-colors group-hover:text-gray-900 group-[.is-active]:text-gray-900">
      {{ link.name }}
    </span>
    
    <div v-if="isCollapsed" class="absolute left-14 scale-0 group-hover:scale-100 transition-all bg-gray-800 text-white text-xs px-3 py-1.5 rounded-md z-[100] md:block hidden pointer-events-none">
      {{ link.name }}
    </div>
  </RouterLink>
</nav>
    <section class="px-4 mt-8 flex-1">
      <p v-if="!isCollapsed" class="text-[10px] text-gray-500 font-bold mb-4 uppercase tracking-[0.2em] ml-2">Socials</p>
      <ul class="flex flex-col space-y-1">
        <li v-for="social in socials" :key="social.name">
          <a :href="social.url" target="_blank" class="group relative flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-gray-300/40 transition-all" :class="social.hover">
            <font-awesome-icon 
               :icon="['fab', social.icon]" 
               class="text-xl shrink-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110" 
            />
            <span v-if="!isCollapsed" class="text-sm font-medium transition-colors group-hover:text-gray-900">{{ social.label }}</span>
          </a>
        </li>
      </ul>
    </section>

    <div class="px-4 py-6 border-t border-gray-300/50">
      <button 
        @click.stop="isVisible = true" 
        class="group bg-blue-600 text-white rounded-xl transition-all hover:bg-blue-500 flex items-center justify-center shadow-lg active:scale-95" 
        :class="isCollapsed ? 'w-10 h-10' : 'w-full py-2.5'"
      >
        <font-awesome-icon 
          :icon="['fas', 'file-lines']" 
          class="transition-transform duration-300 group-hover:rotate-12"
        />
        <span v-if="!isCollapsed" class="ml-2 font-bold text-sm tracking-wide">Resume</span>
      </button>
    </div>
    <!-- for the Resume -->
    <Teleport to="body">
      <div 
        v-if="isVisible" 
        class="fixed inset-0 flex items-center justify-center bg-gray-900/90 backdrop-blur-sm p-2 sm:p-4"
        style="z-index: 9999;" 
        @click.self="isVisible = false"
      >
        <div class="relative w-[95%] md:max-w-2xl h-[85vh] md:h-[90vh] flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
          <div class="flex-none flex justify-between items-center p-4 border-b bg-gray-50">
            <a href="/John_Ibeh_(CV).pdf" download class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-transparent hover:border hover:text-blue-600 hover:border-blue-600 transition">
              Download PDF
            </a>
            <button @click="isVisible = false" class="text-gray-600 hover:text-black text-3xl p-2">&times;</button>
          </div>
          <div class="flex-1 overflow-y-auto p-2 md:p-4 bg-gray-300 text-center">
            <img src="../assets/resumee.png" alt="My resume" class="inline-block w-full h-auto rounded shadow-md" />
          </div>
        </div>
      </div>
    </Teleport>
    <!-- for the profile_Picture -->
    <Teleport to="body">
      <div 
        v-if="ProfileIsVisible" 
        class="fixed inset-0 flex items-center justify-center bg-gray-900/90 backdrop-blur-sm p-2 sm:p-4"
        style="z-index: 9999;" 
        @click.self="isVisible = false"
      >
        <div class="relative w-[95%] md:max-w-2xl h-[85vh] md:h-[90vh] flex flex-col bg-gray-50 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
          <div class="flex-none flex justify-between items-center p-4 border-b bg-slate-200">
            <div>
              <h1 class="text-3xl text-blue-600">John</h1>
            <h1 class="text-xl text-blue-600">The Developer</h1>
            </div>
            <button @click="ProfileIsVisible = false" class="text-gray-600 hover:text-black text-3xl p-2">&times;</button>
          </div>
          <div class="flex-1 overflow-y-auto p-2 md:p-4 bg-slate-500 text-center">
            <img src="../assets/pp.png" alt="My resume" class="inline-block w-full h-auto rounded shadow-md" />
          </div>
        </div>
      </div>
    </Teleport>
  </aside>
</template>

<script>
export default {
  props: ['isCollapsed'],
  emits: ['closeMobile', 'toggleCollapse'],
  data() {
    return {
      isVisible: false,
      ProfileIsVisible: false,
      navLinks: [
        { name: 'Home', to: '/', icon: 'home' },
        { name: 'About', to: '/about', icon: 'user' },
        { name: 'Projects', to: '/projects', icon: 'briefcase' },
        { name: 'Contact', to: '/contact', icon: 'envelope' }
      ],
      socials: [
        { name: 'LinkedIn', label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/uche-ibeh-1b0394284/', hover: 'hover:text-blue-600' },
        { name: 'GitHub', label: 'GitHub', icon: 'github', url: 'https://github.com/uche-john', hover: 'hover:text-black' },
        { name: 'WhatsApp', label: 'WhatsApp', icon: 'whatsapp', url: 'https://wa.me/09015752292', hover: 'hover:text-green-500' }
      ]
    }
  }
}
</script>