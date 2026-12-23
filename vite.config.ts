import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
            if (id.includes('leaflet')) {
              return 'vendor-leaflet';
            }
            if (id.includes('firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('viem')) {
              return 'vendor-viem';
            }
          }
          if (id.includes('src/data/plants.ts')) {
            return 'botanical-database';
          }
          // plantTranslations.ts không gán manualChunk: nó chỉ được nạp động (plantTranslationsLazy.ts),
          // gán thủ công sẽ kéo các module dùng chung vào chunk này và buộc trang tiếng Việt tải nó.
          if (id.includes('src/data/clinicCases.ts')) {
            return 'clinic-database';
          }
          if (id.includes('src/data/swapOffers.ts')) {
            return 'swap-database';
          }
        },
      },
    },
  },
});

