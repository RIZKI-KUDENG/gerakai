# GerakAI — Menganimasikan dengan AI

Panduan interaktif berbahasa Indonesia mengenai prinsip dan alur kerja membuat animasi bersama AI. Proyek ini merupakan adaptasi bahasa Indonesia dengan desain visual, maskot (**Kinet**), serta demonstrasi interaktif orisinal berdasarkan materi referensi [Animating with AI — Agenti-quette](https://www.agentiquette.dev/animating) karya Caleb Wu.

## Mengapa GerakAI?

- **Ringan di perangkat:** Seluruh animasi 2D menggunakan properti GPU (`transform` dan `opacity`) tanpa loop `requestAnimationFrame` global yang membebani CPU.
- **Jeda otomatis di luar layar:** Setiap bagian di bawah lipatan layar memanfaatkan `content-visibility: auto`, `contentvisibilityautostatechange`, serta fallback `IntersectionObserver` dan `document.visibilitychange` agar demonstrasi yang tidak terlihat berhenti bekerja.
- **3D hemat daya (opsional / on-demand):** Panggung 3D pada hero, pratinjau *Presence*, dan mode 3D di *The Rig* dimuat secara terpisah (`code-splitting`), menggunakan `powerPreference: "low-power"`, dibatasi 30fps saat berputar, berhenti total saat diam, dan dilengkapi fallback SVG bila WebGL tidak tersedia.
- **Tanpa duplikasi DOM & video berat:** Galeri karya menggunakan satu DOM dengan native CSS `scroll-snap-type` (bukan kloning 3×), serta seluruh storyboard, alur anotasi, dan editor keyframe dibuat sebagai komponen SVG/CSS interaktif.
- **Aksesibel:** Mendukung `prefers-reduced-motion`, kontrol Jeda/Putar per pelat, tombol global **Jeda Semua**, navigasi keyboard, dan `<dialog>` native pada menu seluler.

## Struktur Materi

1. **Pengantar** — 8 contoh karya & studi kasus interaktif
2. **Fable 5.1 vs After Effects & Rive** — Perbandingan kecepatan, partikel, dan koordinasi relasional
3. **Mencari & Mengkalibrasi Ide** — Moodboard inspirasi & grid 8 eksplorasi lo-fi
4. **Membumikan Animasi dengan Cerita** — Storyboard 3 babak (*antusias → selebrasi → pusing*)
5. **Mendapatkan Hasil yang Memuaskan** — Animasi kecil (+ 6 contoh prompt interaktif), multi-komponen, kalibrasi 6 langkah, dan editor keyframe
6. **Membangun Alat Bantu Pribadi** — *The Rig* (2D skematik & 3D kedalaman) dengan aturan zona mati `±2.3`
7. **Catatan Penutup: Menahan Diri** — Perbandingan *terlalu bising* vs *terkendali & bermakna*
8. **Catatan Kaki** — Tautan referensi asli dan catatan proses belajar

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Kredit & Atribusi

- **Adaptasi, Desain & Pengembangan:** [M Rizki Arya Nanda (@RIZKI-KUDENG)](https://github.com/RIZKI-KUDENG)
- **Sumber Materi Referensi:** [Animating with AI — Agenti-quette](https://www.agentiquette.dev/animating) oleh Caleb Wu
