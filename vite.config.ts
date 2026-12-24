/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { IMAGE_CACHE } from './src/pwa/runtimeCaching';

export default defineConfig({
  base: '/roulette-recipes/',
  build: {
    rolldownOptions: {
      output: {
        // Mỗi nhóm món một file: workbox bỏ qua file quá 2 MB nên gộp chung sẽ mất chế độ offline.
        codeSplitting: {
          groups: [
            {
              test: /src[\\/]data[\\/]dishes[\\/](?!index)/,
              name: (id) => `mon-${/([\w-]+)\.ts$/.exec(id)?.[1] ?? 'khac'}`,
            },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/icon.svg'],
      manifest: {
        name: 'Vòng quay món ăn',
        short_name: 'Ăn gì?',
        description: 'Chọn nguyên liệu trong tủ lạnh, quay ra món để tự nấu.',
        lang: 'vi',
        display: 'standalone',
        start_url: '/roulette-recipes/',
        scope: '/roulette-recipes/',
        theme_color: '#0a7a50',
        background_color: '#0a7a50',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png}'],
        runtimeCaching: [
          IMAGE_CACHE,
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
            handler: 'CacheFirst',
            options: { cacheName: 'google-fonts', expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
