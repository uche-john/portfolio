<script>
import Project1 from '../components/project1.vue';
import cabwireImg from '../assets/cabwire.png';
import Cart from '../assets/linkedcart.png';
import Hub from '../assets/hub.png';

export default {
  components: { Project1 },
  data() {
    return {
      imgurl: cabwireImg,
      cart: Cart,
      hub: Hub,

    }
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto py-12 md:py-16 px-4 md:px-6 overflow-x-hidden">
    
    <header class="mb-16 md:mb-10">
      <h1 class="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-500 tracking-tight mb-6 leading-tight">
        Hello There! I'm <span class="text-blue-600  text-4xl md:text-6xl block sm:inline">John </span>
        <span class="text-blue-600 text-3xl">The Developer.</span>
      </h1>
      
      <div class="space-y-4 max-w-2xl">
        <p class="text-lg md:text-2xl text-gray-600 leading-relaxed">
          I'm a <span class="font-semibold text-gray-800">Vue.js Developer</span> dedicated to building products that impact millions of lives.
        </p>
        <p class="text-base md:text-lg text-gray-500 leading-relaxed">
          With 4 years of experience, I specialize in building scalable, performance-optimized, and aesthetically pleasing web applications.
        </p>
      </div>
    </header>

    <section>
      <div class="flex items-center gap-4 mb-6">
        <h2 class="text-xl md:text-2xl font-bold text-gray-900 whitespace-nowrap">
          Featured Projects
        </h2>
        <div class="h-px w-full bg-gray-300 hidden xs:block"></div>
      </div>

      <div class="grid gap-8 md:gap-12 w-full">
        <Project1 
          ProjectName="Ticket-Hub Ticketing Platform" 
          :src="imgurl" 
          summary="A comprehensive web app where users can create, manage and purchase event tickets. Featuring fast onboarding, secure payment integration, and automated refund processing."
        />
        <Project1 
          ProjectName="Linked Cart" 
          :src="cart"
          summary="A creative portfolio and e-commerce hybrid built for a high-end fashion brand, prioritizing lightning-fast load times and high-fidelity transitions."
        />
        
        <Project1 
          ProjectName="Prop Bet" 
          :src="hub"
          summary="A high-performance sports analytics platform. Focused on delivering real-time data visualizations and complex betting logic with a seamless user experience."
        /> 
        
        
      </div>
    </section>

    <footer class="mt-20 md:mt-24 pt-8 border-t border-gray-100 text-gray-400 text-xs md:text-sm">
      <p>© 2024 John — Built with Vue.js & Tailwind CSS</p>
    </footer>
  </div>
</template>