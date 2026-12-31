import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      'https://framer.com/m/TextMotion-VPcWBf.js@oyQpMWKHoeJxc8eGpqKt': fileURLToPath(
        new URL('./src/vendor/TextMotion.mjs', import.meta.url),
      ),
    },
  },
  plugins: [react()],
})
