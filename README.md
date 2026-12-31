# GerakAI

Panduan berbahasa Indonesia tentang bekerja dengan AI. Dibangun dengan Vite, React, dan TypeScript.

## Daftar bab

Pengelompokan jenjang (`Dasar`, `Menengah`, `Lanjut`) diatur dari satu sumber di `src/bab/daftar.ts` dan dipakai bersama di beranda serta menu `Bab` pada navbar. Jenjang tanpa bab tidak ditampilkan.

### Dasar

1. **AI itu apa** — Apa yang bisa ia bantu, dan apa yang tetap jadi keputusanmu.
2. **Cara menyuruh AI** — Menulis perintah yang jelas supaya hasilnya tidak meleset.
3. **Workflow dasar** — Rencanakan, kerjakan, periksa, perbaiki, lalu putar lagi.
4. **Praktik edit video** — Potong, susun, beri teks, atau beri suara. Ambil yang kamu butuhkan saja.
5. **Praktik membuat web sederhana** — Dari catatan ide sampai halaman yang terbuka di browsermu.
6. **Menghubungkan AI ke aplikasi lain** — Supaya AI bisa membaca jadwal, email, atau file yang kamu pilih, dengan izin darimu.
7. **Kalau AI salah** — Mengenali jawaban yang melenceng, lalu menariknya kembali.

### Menengah

8. **Model dan LLM** — Beda LLM, model, dan agent, dan kapan model kecil sudah cukup.
9. **Token** — Cara AI memotong tulisan, dan kenapa itu menentukan biaya dan batas.
10. **Konteks** — Apa saja yang dibaca AI sebelum menjawab, dan kenapa ia bisa lupa.
11. **Embedding** — Bagaimana komputer tahu dua hal mirip, walaupun kata-katanya berbeda.
12. **RAG: cari dulu, baru jawab** — Supaya AI menjawab dari dokumenmu, dan kamu bisa mengecek sumbernya.

### Lanjut

13. **Tool dan MCP: alat kerja untuk AI** — Cara AI mengecek cuaca atau mengisi kalender, padahal ia hanya menulis.
14. **Instruksi, skill, dan memori: cukup bilang sekali** — Cara menitipkan keterangan ke AI supaya tidak kamu ketik di tiap obrolan.
15. **Bekerja dengan banyak agent: bagi, lalu satukan** — Cara memecah pekerjaan besar ke beberapa agent, dan kapan satu saja sudah cukup.
16. **Loop dan pengaman: jalan sendiri, ada remnya** — Cara menyuruh AI mencoba sendiri sampai selesai, lengkap dengan batas berhenti dan izin darimu.
17. **Praktik: tanya jawab dari dokumenmu sendiri** — Pilah berkasnya, tanyakan isinya, lalu cek jawabannya sampai ke kalimat aslinya.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi dan pratinjau:

```bash
npm run build
npm run preview
```

## Struktur folder

- `index.html` — Halaman beranda.
- `bab/<slug>/index.html` — Halaman tiap bab.
- `src/main.tsx` — Titik masuk beranda.
- `src/beranda/` — Komponen, panggung ilustrasi, ikon bab, dan pemutar cerita beranda.
- `src/bab/` — Daftar bab, tipe blok, komponen halaman bab, gaya, dan isi bab di `src/bab/isi/`.
- `src/depan/` — Gaya dasar beranda (`depan.css`) dan font Schibsted Grotesk (`huruf/`).
- `DESIGN.md` — Aturan desain, ilustrasi, gerak, batas berat, dan suara tulisan. Baca sebelum mengubah tampilan, ilustrasi, gerak, atau teks.

## Kredit & lisensi

- **Penulis:** [M Rizki Arya Nanda (@RIZKI-KUDENG)](https://github.com/RIZKI-KUDENG)
- **Inspirasi:** [agentiquette.dev](https://www.agentiquette.dev) karya Caleb Wu
- **Font:** Schibsted Grotesk (`src/depan/huruf/`), berlisensi SIL Open Font License (OFL).
