<template>
  <section id="projects" class="max-w-5xl mx-auto py-16 px-6">
    
    <div class="mb-12">
      <p class="text-blue-600 tracking-[0.2em] text-xl uppercase font-bold mb-2">Projects</p>
      <h2 class="text-3xl md:text-4xl font-bold text-gray-500 tracking-tight">What I've been working on</h2>
    </div>

    <div class="space-y-8">
      <div
        v-for="(project, index) in projects"
        :key="index"
        class="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row h-auto md:h-72"
      >
        <div class="md:w-2/5 overflow-hidden relative bg-gray-200">
          <img 
            :src="project.image" 
            :alt="project.title" 
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
        </div>

        <div class="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
          <div class="flex justify-between items-start mb-3">
            <h3 class="text-2xl font-bold text-gray-900 leading-tight">
              {{ project.title }}
            </h3>
            <div class="flex gap-3">
               <a :href="project.github" class="text-gray-400 hover:text-gray-900 transition-colors">
                 <font-awesome-icon :icon="['fab', 'github']" class="text-xl" />
               </a>
               <a :href="project.live" class="text-gray-400 hover:text-blue-600 transition-colors">
                 <font-awesome-icon icon="bolt" class="text-xl" />
               </a>
            </div>
          </div>

          <p class="text-gray-500 text-sm md:text-base leading-relaxed mb-6 line-clamp-2 md:line-clamp-3">
            {{ project.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="(tech, i) in project.tech"
              :key="i"
              class="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import project1 from '../assets/ticket.PNG'
import project2 from '../assets/dish-resta.webp'
import project3 from '../assets/linkedcart.png'
import project4 from '../assets/dish-riders.webp'
import project5 from '../assets/eden.png'
import project6 from '../assets/cabwire.png'

const projects = [
   {
    title: "Dishpatch Web App",
    description: "Performance-focused headless commerce platform. Utilizes a Laravel-driven product engine with a lightweight Vue frontend for sub-second page loads.",
    tech: ["Vue.js", "Laravel", "Pinia", "Vite"],
    image: project4,
    live: "https://dishpatch-riders.vercel.app/",
    github: "https://github.com/uche-john"
  },
  {
    title: "Ticket-Hub Platform",
    description: "An end-to-end event ticketing solution. Built with Laravel for the backend API and Vue 3 for a seamless, reactive user interface. Features secure payments and automated QR code generation.",
    tech: ["Laravel", "Vue 3", "MySQL", "Tailwind"],
    image: project1,
    live: "https://uzzina.koyeb.app/",
    github: "https://github.com/uche-john"
  },
   {
    title: "Human Resources and Outsourcing firm",
    description: "Performance-focused headless commerce platform. Utilizes a Laravel-driven product engine with a lightweight Vue frontend for sub-second page loads.",
    tech: ["Word Press", "PHP"],
    image: project5,
    live: "https://edensrpeople.com/",
    github: "https://github.com/uche-john"
  },
  {
    title: "Dishpatch Restaurants Web App",
    description: "Real-time sports analytics dashboard. Leverages Firebase for live data synchronization and Chart.js for visualizing betting trends and performance metrics.",
    tech: ["Vue.js", "Firebase", "Chart.js", "Tailwind"],
    image: project2,
    live: "https://dishpatch-riders.vercel.app/",
    github: "https://github.com/uche-john"
  },
  {
    title: "LinkedCart E-commerce",
    description: "Performance-focused headless commerce platform. Utilizes a Laravel-driven product engine with a lightweight Vue frontend for sub-second page loads.",
    tech: ["Vue.js", "Laravel", "Pinia", "Vite"],
    image: project3,
    live: "https://www.brandbucket.com/names/cabwire/git",
    github: "https://github.com/uche-john"
  },
   {
    title: "Cabwire",
    description: "Performance-focused headless commerce platform. Utilizes a Laravel-driven product engine with a lightweight Vue frontend for sub-second page loads.",
    tech: ["Vue.js", "Laravel", "Pinia", "Vite"],
    image: project6,
    live: "https://www.brandbucket.com/names/cabwire/git",
    github: "https://github.com/uche-john"
  },
 
]
</script>