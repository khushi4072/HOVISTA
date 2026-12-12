export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  nitro: {
    preset: 'netlify'
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Hovista Frames – Doors, Windows, Better Living',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover'
        },
        {
          name: 'description',
          content: 'Hovista Frames makes premium doors and windows, made to measure and fitted by our own team.'
        }
      ]
    }
  }
})