// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  nitro: {
    prerender: {
      routes: ['/', '/docs', '/toolbox', '/editors', '/editors/json', '/editors/html', '/editors/latex', '/editors/sql', '/intel'],
      ignore: ['/en/**'],
      failOnError: false
    }
  }
})
