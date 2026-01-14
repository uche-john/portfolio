<template>
  <section class="mx-7 mt-10">
    <h1 class="text-4xl font-bold text-gray-500 mb-6 text-center">
      Contact Me
    </h1>

    <!-- FORM -->
    <form @submit.prevent="submitForm" class="border border-amber-200 rounded-2xl p-6 max-w-sm mx-auto">
      
      <!-- Name Input -->
      <div class="mb-4">
        <input
          type="text"
          placeholder="John Doe"
          v-model.trim="form.name"
          class="w-full border border-cyan-300 rounded-2xl px-4 py-2
                 focus:outline-none focus:ring-2 focus:ring-cyan-300
                 focus:bg-cyan-100"
        />
        <p v-if="form.name && !isNameValid" class="text-red-500 mt-2 text-sm">
          Name must be at least 3 characters
        </p>
      </div>

      <!-- Email Input -->
      <div class="mb-4">
        <input
          type="email"
          placeholder="johnDoe@gmail.com"
          v-model.trim="form.email"
          class="w-full border border-cyan-300 rounded-2xl px-4 py-2
                 focus:outline-none focus:ring-2 focus:ring-cyan-300
                 focus:bg-cyan-100"
        />
        <p v-if="form.email && !isEmailValid" class="text-red-500 mt-2 text-sm">
          Enter a valid email address
        </p>
      </div>

      <!-- Message Input -->
      <div class="mb-4">
        <textarea
          placeholder="Your message"
          v-model.trim="form.message"
          rows="5"
          class="w-full p-3 border border-cyan-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:bg-cyan-100"
        ></textarea>
        <p v-if="form.message && !isMessageValid" class="text-red-500 mt-2 text-sm">
          Message must be at least 10 characters
        </p>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="!isFormValid"
        :class="buttonClasses"
      >
        Submit
      </button>

      <!-- Success Message -->
      <p v-if="submitted" class="text-green-500 mt-4 text-center">
        Form submitted successfully!
      </p>
    </form>
  </section>
</template>

<script>
export default {
  data() {
    return {
      form: {
        name: '',
        email: '',
        message: ''
      },
      submitted: false
    };
  },
  computed: {
    // Individual field validation
    isNameValid() {
      return this.form.name.length >= 3;
    },
    isEmailValid() {
      return this.form.email.includes('@');
    },
    isMessageValid() {
      return this.form.message.length >= 10;
    },
    // Overall form validation
    isFormValid() {
      return this.isNameValid && this.isEmailValid && this.isMessageValid;
    },
    // Button styling based on validity
    buttonClasses() {
      return this.isFormValid
        ? 'w-full px-4 py-2 rounded-2xl bg-amber-200 hover:bg-amber-300 text-black transition-all'
        : 'w-full px-4 py-2 rounded-2xl bg-gray-300 text-gray-500 cursor-not-allowed';
    }
  },
  methods: {
    submitForm() {
      console.log('Form data submitted:', this.form);
      
      // Show success message
      this.submitted = true;

      // Reset form
      this.form.name = '';
      this.form.email = '';
      this.form.message = '';

      // Hide success message after 3 seconds
      setTimeout(() => {
        this.submitted = false;
      }, 3000);
    }
  }
};
</script>
