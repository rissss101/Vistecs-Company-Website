import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // Local testing of the contact form: run `npm run php` in a second terminal, and Vite
    // passes /api requests on to PHP's built-in server. On the live site Apache runs the PHP.
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})
