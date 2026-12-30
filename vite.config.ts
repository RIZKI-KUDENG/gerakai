import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    rollupOptions: {
      input: {
        main: 'index.html',
        'bab-ai-itu-apa': 'bab/ai-itu-apa/index.html',
        'bab-cara-menyuruh-ai': 'bab/cara-menyuruh-ai/index.html',
        'bab-workflow-dasar': 'bab/workflow-dasar/index.html',
        'bab-edit-video': 'bab/edit-video/index.html',
        'bab-web-sederhana': 'bab/web-sederhana/index.html',
        'bab-hubungkan-aplikasi': 'bab/hubungkan-aplikasi/index.html',
        'bab-kalau-ai-salah': 'bab/kalau-ai-salah/index.html',
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'react-vendor';
          }
          // Satu berkas untuk kerangka ilustrasi, supaya tidak terpecah menjadi beberapa permintaan.
          if (/src\/ilustrasi\/(KerangkaCerita|Panggung|bagianTokoh|giliran|usePemutarCerita|tokoh)\./.test(id)) {
            return 'kerangka';
          }
        },
      },
    },
  },
});
