<template>
  <div>
    <div class="ph">
      <div class="wrap">
        <h1>Let's talk about your home</h1>
        <p>Tell us what you need and we will help you choose the right frames.</p>
      </div>
    </div>

    <section id="quote" class="sand">
      <div class="wrap quote">
        <div class="rv">
          <h2>Book a free consultation</h2>
          <p>Share a few details and your email app will open with your request ready to send.</p>
          <p><strong>Call:</strong> <a href="tel:+910000000000">+91 00000 00000</a></p>
          <p><strong>Email:</strong> <a href="mailto:hello@hovista.example">hello@hovista.example</a></p>
        </div>

        <form class="rv" @submit.prevent="submitQuote">
          <div class="row">
            <label>
              Name
              <input v-model="form.name" name="name" autocomplete="name" required>
            </label>
            <label>
              Phone
              <input v-model="form.phone" name="phone" type="tel" autocomplete="tel" required>
            </label>
          </div>
          <label>
            Email
            <input v-model="form.email" name="email" type="email" autocomplete="email" required>
          </label>
          <label>
            What are you planning?
            <select v-model="form.project" name="project" required>
              <option value="" disabled>Select a project</option>
              <option>Windows</option>
              <option>Doors</option>
              <option>Windows and doors</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label>
            Tell us about your space
            <textarea v-model="form.message" name="message" rows="5" placeholder="Room, approximate size, or anything we should know"></textarea>
          </label>
          <button class="btn" type="submit">Prepare my enquiry</button>
          <p class="note" aria-live="polite">{{ status }}</p>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Contact – Hovista Frames' })
useReveal()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  project: '',
  message: ''
})
const status = ref('')

function submitQuote() {
  const subject = encodeURIComponent(`Hovista quote request: ${form.project}`)
  const body = encodeURIComponent([
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email}`,
    `Project: ${form.project}`,
    '',
    form.message || 'No additional details provided.'
  ].join('\n'))

  status.value = 'Opening your email app…'
  window.location.href = `mailto:hello@hovista.example?subject=${subject}&body=${body}`
}
</script>