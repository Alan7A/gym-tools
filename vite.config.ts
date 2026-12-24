import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { SvelteKitPWA } from '@vite-pwa/sveltekit';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
    SvelteKitPWA({
      injectRegister: false,
      manifest: false,
      includeAssets: ['manifest.webmanifest'],
      workbox: {
        clientsClaim: true,
        skipWaiting: true,
        navigateFallback: null
      }
    })
  ]
});
