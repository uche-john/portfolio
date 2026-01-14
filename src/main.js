import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

/* FontAwesome Setup */
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// 1. Grouped Solid Icons (fas)
import { 
  faHome, 
  faUser, 
  faGear, 
  faBolt, 
  faBriefcase, 
  faEnvelope, 
  faFileLines, 
  faChevronLeft, // Kept here (Correct)
  faBars         // Added this just in case you want the Hamburger icon later
} from '@fortawesome/free-solid-svg-icons'

// 2. Grouped Brand Icons (fab)
import { 
  faGithub, 
  faLinkedin, 
  faWhatsapp, 
  faTwitter 
  // faChevronLeft removed from here (It doesn't exist in brands)
} from '@fortawesome/free-brands-svg-icons'

// 3. Add all icons to library
library.add(
  faHome, faUser, faGear, faGithub, faBolt, 
  faBriefcase, faEnvelope, faLinkedin, faWhatsapp, 
  faTwitter, faFileLines, faChevronLeft, faBars
)

// 4. Create App
const app = createApp(App)

app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')