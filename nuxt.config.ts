
// https://nuxt.com/docs/api/configuration/nuxt-config
const siteUrl = 'https://vladyslavchaliuk.onrender.com'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  ssr: true,

  app:{
    head:{
      link: [{ rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/sofia-sans-extra-condensed-latin.woff2', crossorigin: '' }],
      meta: [
        {name: 'freelancehunt', content: '923fc7950bd31ad'}
      ]
    }
  },

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxt/ui',
    '@nuxtjs/i18n'
  ],
  runtimeConfig: { public: { siteUrl } },
  experimental: { viewTransition: true },
  nitro: { prerender: { routes: ['/sitemap.xml'] } },
  // English at /, Ukrainian at /uk. No redirect by browser language: search engines and shared links get the page they asked for.
  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'uk', language: 'uk-UA', name: 'Українська', file: 'uk.json' }
    ]
  },
  css: ['~/assets/css/main.css'],
  icon:{
    customCollections: [{
      prefix: 'portfolio',
      dir: './assets/icons'
    }]
  },

  content: {
    build:{
      markdown:{
        toc:{
          depth: 3
        },
        highlight:{
          theme: {
            // Default theme (same as single string)
            default: 'github-light',
            // Theme used if `html.dark`
            dark: 'github-dark',
          }
        }
      }
    }
  },
})
