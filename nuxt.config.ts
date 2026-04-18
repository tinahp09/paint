export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
    '@vite-pwa/nuxt'
  ],

  

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Awesome Paint',
      short_name: 'Paint',
      theme_color: '#ffffff',
      icons: [
        {
          src: '/icon.png',
          sizes: '192x192',
          type: 'image/png'
        }
      ]
    }
  }
})