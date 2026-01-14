<template>
  <div class="max-w-4xl mx-auto py-12 px-6">
    <h1 class="text-5xl font-bold text-gray-900 mb-8 tracking-tight">About Me</h1>

   <div class="max-w-4xl mx-auto py-5 px-6">
    
    <div>
      <div class="w-full md:w-80 h-55 overflow-hidden rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative bg-gray-100">
        
        <transition name="fade" mode="out-in">
          <img 
            :key="currentIndex" 
            :src="imageArray[currentIndex]" 
            alt="Project Preview" 
            class="w-full h-full object-cover"
          />
        </transition>

      </div>
    </div>

  </div>

    <div class="prose prose-lg text-gray-600 mt-4 max-w-none">
      <p class="text-2xl text-gray-800 font-medium leading-relaxed mb-6">
        Hey there, I’m <span class="text-blue-600 font-bold">Ibeh Uchechukwu John</span> — a Full-Stack Developer specializing in the TALL stack (Tailwind, Alpine, Laravel, Livewire) and Vue.js ecosystem.
      </p>

      <p class="mb-6">
        With a B.Sc. in Computer and Robotics Education, I bridge the gap between complex engineering and user-centered design. I don't just write code; I craft digital experiences where technical precision meets meaningful interaction. My expertise lies in building high-performance applications using <strong>Vue.js</strong> and <strong>Tailwind CSS</strong> on the frontend, powered by <strong>Laravel</strong> and <strong>PHP</strong> on the backend.
      </p>

      <div class="flex flex-wrap gap-2 mb-10">
        <span v-for="skill in ['Vue.js', 'Laravel', 'Tailwind CSS', 'PHP', 'Nuxt.js', 'TypeScript', 'MySQL', 'Web3', 'Vanilla js', 'WordPress']" 
              :key="skill" 
              class="px-3 py-1 bg-gray-100 border border-gray-300 hover:bg-blue-300 rounded-full text-sm font-semibold text-gray-700">
          {{ skill }}
        </span>
      </div>

      <p class="mb-6">
        I’ve delivered full-stack solutions across diverse industries, from ride-hailing and retail to finance. My backend philosophy centers on <strong>Laravel</strong> for its elegant syntax and robust ecosystem, ensuring secure authentication, efficient database management, and scalable APIs. On the frontend, I use <strong>Vue 3 (Options & Composition API)</strong> and <strong>Pinia</strong> to create reactive, lightning-fast interfaces.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 my-16 bg-gray-50 p-8 rounded-3xl border border-gray-100">
        <div>
          <h3 class="text-gray-900 font-bold mb-2 flex items-center gap-2">
            <font-awesome-icon icon="bolt" class="text-blue-500" /> Performance First
          </h3>
          <p class="text-sm">From optimized SQL queries in Laravel to lazy-loading Vue components, I build for speed.</p>
        </div>
        <div>
          <h3 class="text-gray-900 font-bold mb-2 flex items-center gap-2">
            <font-awesome-icon icon="user" class="text-blue-500" /> User-Centric
          </h3>
          <p class="text-sm">I advocate for the end-user, ensuring accessibility (a11y) and intuitive UX in every feature.</p>
        </div>
        <div>
          <h3 class="text-gray-900 font-bold mb-2 flex items-center gap-2">
            <font-awesome-icon icon="gear" class="text-blue-500" /> Clean Architecture
          </h3>
          <p class="text-sm">I write maintainable, SOLID code that teams can scale without technical debt.</p>
        </div>
        <div>
          <h3 class="text-gray-900 font-bold mb-2 flex items-center gap-2">
            <font-awesome-icon icon="briefcase" class="text-blue-500" /> Business Value
          </h3>
          <p class="text-sm">I see technology as a tool to solve real-world problems and drive growth.</p>
        </div>
      </div>

      <p class="mb-6">
        Beyond the traditional stack, I am currently exploring the intersection of the web and decentralized systems. Learning <strong>Date Engineering, Web3 and Blockchain Development</strong> allows me to think about trustless architectures and the future of digital ownership.
      </p>

      <div class="mt-12 pt-8 border-t border-gray-200">
        <p class="text-xl font-semibold text-gray-800">
          Let’s build something meaningful together.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
// Import your images so Vite handles them correctly
import img1 from '../assets/pp.png'
import img2 from '../assets/ppp.jpg'

export default {
  data() {
    return {
      currentIndex: 0,
      timer: null,
      imageArray: [img2, img1]
    }
  },
  mounted() {
    this.startLoop();
  },
  beforeUnmount() {
    // Crucial: Stop the timer when the user leaves the page
    this.stopLoop();
  },
  methods: {
    startLoop() {
      this.timer = setInterval(() => {
        this.nextImage();
      }, 3500); // 2000ms = 2 seconds
    },
    stopLoop() {
      clearInterval(this.timer);
    },
    nextImage() {
      // Loop back to 0 if at the end of the array
      this.currentIndex = (this.currentIndex + 1) % this.imageArray.length;
    }
  }
}
</script>

<style scoped>
/* Smooth Fade Animation */
.fade-enter-active,
.fade-leave-active {
  
}

.fade-enter-from,
.fade-leave-to {
 
}
</style>