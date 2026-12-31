import { defineConfig } from 'vite';
import { daftarBab } from './src/bab/daftar';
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
        'bab-model-llm': 'bab/model-llm/index.html',
        'bab-token': 'bab/token/index.html',
        'bab-konteks': 'bab/konteks/index.html',
        'bab-embedding': 'bab/embedding/index.html',
        'bab-rag': 'bab/rag/index.html',
        'bab-tool-mcp': 'bab/tool-mcp/index.html',
        'bab-instruksi-skill-memori': 'bab/instruksi-skill-memori/index.html',
        'bab-banyak-agent': 'bab/banyak-agent/index.html',
        'bab-loop-pengaman': 'bab/loop-pengaman/index.html',
        'bab-praktik-rag': 'bab/praktik-rag/index.html',
      },
      output: {
        manualChunks(id) {
          if (/\/src\/ilustrasi\/(potongan|ikon)\.tsx$/.test(id)) return 'potongan';
          // Dipakai beberapa bab; tanpa ini bab lain ikut memuat semua gambar bab Token.
          if (/\/src\/ilustrasi\/huruf\.ts$/.test(id)) return 'huruf';
          // Gambar satu bab dimuat bersama. Satukan agar gzip bisa memadatkan pola yang berulang.
          const nama = id.match(/\/src\/ilustrasi\/(?:adegan|sela|interaktif)\/([^/]+)\.(?:tsx|css)$/)?.[1];
          if (nama) {
            const bab = daftarBab.find(({ slug }) => nama === slug || nama.startsWith(slug + '-'));
            if (bab) return 'gambar-' + bab.slug;
          }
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
