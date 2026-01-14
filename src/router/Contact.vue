<template>
  <section id="contact" class="max-w-4xl mx-auto py-16 px-6">
    <div class="text-left mb-7">
      <p class="text-blue-600 tracking-[0.2em] text-sm uppercase font-bold mb-2">Contact</p>
      <h2 class="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Get in Touch</h2>
      <p class="text-gray-500 mt-4 max-w-xl text-lg leading-relaxed">
        Have a project in mind or just want to chat? I'm always open to discussing new opportunities and technical challenges.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-5 gap-12">
      <div class="md:col-span-2 space-y-8">
        <div>
          <h3 class="text-gray-900 font-bold mb-2 uppercase text-xs tracking-widest">Email Me</h3>
          <a href="mailto:ucheibeh03@gmail.com" class="text-xl text-blue-600 hover:underline font-medium">ucheibeh03@gmail.com</a>
        </div>
        <div>
          <h3 class="text-gray-900 font-bold mb-2 uppercase text-xs tracking-widest">Location</h3>
          <p class="text-xl text-gray-700 font-medium">Abuja, Nigeria</p>
        </div>
        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
            <font-awesome-icon :icon="['fab', 'linkedin']" />
          </a>
          <a href="#" class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition-all">
            <font-awesome-icon :icon="['fab', 'github']" />
          </a>
        </div>
      </div>

      <div class="md:col-span-3">
        <transition name="fade" mode="out-in">
          <div v-if="submitted" class="bg-green-50 border border-green-100 p-8 rounded-3xl text-center">
             <font-awesome-icon icon="bolt" class="text-green-500 text-4xl mb-4" />
             <h3 class="text-green-900 font-bold text-xl">Message Sent!</h3>
             <p class="text-green-700 mt-2">Thanks for reaching out, {{ lastSubmittedName }}. I'll get back to you shortly.</p>
             <button @click="submitted = false" class="mt-6 text-green-800 font-semibold underline">Send another message</button>
          </div>

          <form v-else @submit.prevent="submitForm" class="flex flex-col gap-6">
            <div class="flex flex-col">
              <label class="text-gray-900 font-bold text-sm mb-2 ml-1">Name</label>
              <input
                type="text"
                v-model.trim="form.name"
                placeholder="Full Name"
                class="px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50"
              />
            </div>

            <div class="flex flex-col">
              <label class="text-gray-900 font-bold text-sm mb-2 ml-1">Email</label>
              <input
                type="email"
                v-model.trim="form.email"
                placeholder="email@example.com"
                class="px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50"
              />
            </div>

            <div class="flex flex-col">
              <label class="text-gray-900 font-bold text-sm mb-2 ml-1">Message</label>
              <textarea
                v-model.trim="form.message"
                placeholder="How can I help you?"
                rows="5"
                class="px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              :disabled="isDisabled || isSubmitting"
              class="group relative overflow-hidden py-4 rounded-2xl font-bold text-lg shadow-lg transition-all active:scale-95 flex items-center justify-center gap-3"
              :class="isDisabled ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-blue-600 shadow-blue-500/20'"
            >
              <span v-if="isSubmitting">Sending...</span>
              <template v-else>
                <span>Send Message</span>
                <font-awesome-icon icon="envelope" class="transition-transform group-hover:translate-x-1" />
              </template>
            </button>
          </form>
        </transition>
      </div>
    </div>
  </section>
</template>

<script>
// 1. Make sure you ran: npm install @emailjs/browser
import emailjs from '@emailjs/browser';

export default {
  data() {
    return {
      isSubmitting: false,
      submitted: false,
      lastSubmittedName: '', // To personalize the success message
      form: {
        name: '',
        email: '',
        message: ''
      }
    }
  },
  computed: {
    isNameValid() { return this.form.name.length >= 3 },
    isEmailValid() { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email) },
    isMessageValid() { return this.form.message.length >= 10 },
    isDisabled() { return !(this.isNameValid && this.isEmailValid && this.isMessageValid) }
  },
  methods: {
    async submitForm() {
      this.isSubmitting = true;

      // 2. Replace these with your actual IDs from the EmailJS Dashboard
      const SERVICE_ID = 'service_wcy6o0m'; 
      const TEMPLATE_ID = 'template_qhbazol';
      const PUBLIC_KEY = 'zuVaiSY7THXYfv7NP';

      try {
        const templateParams = {
          name: this.form.name,
          email: this.form.email,
          message: this.form.message
        };

        await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
        
        this.lastSubmittedName = this.form.name;
        this.submitted = true;
        
        // Reset the form
        this.form = { name: '', email: '', message: '' };

      } catch (error) {
        console.error('FAILED...', error);
        // This will show you exactly why it failed in an alert
        alert("Failed to send: " + (error.text || "Check console for details"));
      } finally {
        this.isSubmitting = false;
      }
    }
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>