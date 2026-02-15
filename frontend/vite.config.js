import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-vite-plugin'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), TanStackRouterVite(),],


 build: {
    rollupOptions: {
      output: {
        entryFileNames: 'js/[name]-[hash].js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: ({ name }) => {
          if (/\.(gif|jpe?g|png|svg|webp)$/.test(name)) {
            return 'images/[name]-[hash][extname]';
          } else if (/\.css$/.test(name)) {
            return 'css/[name]-[hash][extname]';
          } else if (/\.(woff|woff2|eot|ttf|otf)$/.test(name)) {
            return 'fonts/[name]-[hash][extname]';
          }
          return '[name]-[hash][extname]';
        }
      }
    }
  }


})
