import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
// Fix: Import process to resolve TypeScript error where 'cwd' property is missing on the global process object.
import process from 'process';

export default defineConfig(({ mode }) => {
  // Carica le variabili d'ambiente (incluse quelle di Vercel)
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Inietta la API_KEY nel codice per renderla accessibile come process.env.API_KEY
      'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
    },
    build: {
      outDir: 'dist',
    }
  };
});
