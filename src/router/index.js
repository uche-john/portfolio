import { createRouter, createWebHistory } from 'vue-router'
import Home from './Home.vue'
import About from './About.vue'
import Contact from './Contact.vue'
import Projects from './Projects.vue'
import Resume from './Resume.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/projects', component: Projects },
  { path: '/resume', component: Resume },
  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
