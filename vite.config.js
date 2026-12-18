import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { rizzBookingPlugin } from './server/bookingPlugin.mjs';

export default defineConfig({
  plugins: [react(), rizzBookingPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
