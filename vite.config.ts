import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    // Keep React in its own chunk so it stays cached across site updates.
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
