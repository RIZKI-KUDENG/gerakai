import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'loop-pengaman',
  nomor: 16,
  judul: 'Loop dan pengaman: jalan sendiri, ada remnya',
  ringkas:
    'Cara menyuruh AI mencoba sendiri sampai selesai, lengkap dengan batas berhenti dan izin darimu.',
  menitBaca: 4,
  isi: [
    // Badan utama: tetap utuh tanpa bagian rincian di bawah.
    {
      jenis: 'paragraf',
      teks: 'Di bab 3, kamu yang memeriksa hasil lalu menyuruh AI lagi. Sekarang kamu cukup menaruh garis selesainya di awal. AI mengerjakan, mengecek hasilnya sendiri, lalu mengulang sampai garis itu tercapai.',
    },
    {
      jenis: 'istilah',
      kata: 'Loop',
      arti: 'Putaran kerja saat agent mencoba, memeriksa hasilnya, lalu mengulang sendiri sampai syaratnya tercapai, seperti kunci inggris kuning tadi.',
    },
    { jenis: 'subjudul', teks: 'Syarat selesai yang bisa dicek' },
    {
      jenis: 'pilih',
      judul: 'Ganti syarat selesainya, lihat daftarnya',
      gambar: 'loop-pengaman-syarat',
      pilihan: [
        {
          nama: 'Sampai bagus',
          isi: 'Lengkapi nomor telepon di daftar ini sampai bagus.',
          akibat: 'Baru dua baris terisi, AI sudah berhenti karena merasa bagus.',
        },
        {
          nama: 'Sampai sempurna',
          isi: 'Perbaiki terus daftar nomor telepon ini sampai sempurna.',
          akibat: 'Tidak ada ukuran sempurna. AI membongkar ulang tanpa henti.',
        },
        {
          nama: '4 baris terisi',
          isi: 'Isi nomor telepon dari catatan sampai ke-4 nama punya nomor.',
          akibat: 'Keempat baris bisa dihitung. Begitu lengkap, AI berhenti.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Kata "sampai bagus" membuat ia berhenti asal atau berputar terus. Tulis ukuran yang bisa dihitung, misalnya semua 20 nama sudah punya nomor, atau tertulis "kosong" bila tidak ditemukan.',
    },
    { jenis: 'subjudul', teks: 'Pasang batas berhenti' },
    { jenis: 'adegan', nama: 'loop-pengaman-batas' },
    {
      jenis: 'paragraf',
      teks: 'Kadang satu bahan memang rusak atau belum ada. Batas percobaan, waktu, atau biaya membuat AI berhenti sebelum jatahmu habis, lalu melaporkan bagian yang macet.',
    },
    { jenis: 'subjudul', teks: 'Pasang rem sebelum jalan' },
    {
      jenis: 'racik',
      judul: 'Nyalakan tiga pengaman di meja kerja',
      gambar: 'loop-pengaman-rem',
      sisa: 'Meja belum berpengaman. Berkas asli dan kiriman masih terbuka.',
      awal: 'Rapikan daftar iuran ini sampai semua baris terisi.',
      bahan: [
        {
          nama: 'Salinan',
          isi: 'Kerjakan di berkas salinan, jangan ubah yang asli.',
          akibat: 'Berkas asli aman di rak. Salah pun mudah diulang.',
        },
        {
          nama: 'Batasi izin',
          isi: 'Hanya baca dan tulis daftar, jangan menghapus berkas.',
          akibat: 'Tombol hapus terkunci. Tidak ada berkas hilang.',
        },
        {
          nama: 'Tanya dulu',
          isi: 'Tunjukkan draf pesan dan tunggu aku setuju sebelum mengirim.',
          akibat: 'Pesan tertahan di meja sampai kamu menyetujuinya.',
        },
      ],
      lengkap: 'AI bebas memutar di salinan, dan berhenti saat perlu izinmu.',
    },
    {
      jenis: 'paragraf',
      teks: 'Biarkan ia berputar sendiri di salinan dengan izin sekecil mungkin. Sebelum mengirim pesan, menghapus berkas, atau membayar, ia wajib berhenti menunggu keputusanmu.',
    },
    {
      jenis: 'istilah',
      kata: 'Guardrail',
      arti: 'Pengaman yang membatasi ruang gerak AI saat berjalan sendiri, seperti memakai salinan dan mengunci izin hapus di meja tadi.',
    },
    {
      jenis: 'istilah',
      kata: 'Human in the loop',
      arti: 'Titik jeda saat AI wajib meminta persetujuan manusia sebelum menjalankan tindakan yang sulit dibatalkan, seperti surat kirim yang ditahan tadi.',
    },
    { jenis: 'subjudul', teks: 'Kenapa izinnya dibatasi' },
    { jenis: 'adegan', nama: 'loop-pengaman-titipan' },
    {
      jenis: 'paragraf',
      teks: 'Saat membaca email atau halaman web dari luar, AI bisa menemukan perintah titipan atau prompt injection, seperti di bab 6. Karena izin uangnya dikunci sejak awal, titipan itu tertahan walaupun AI sedang memutar sendiri.',
    },
    {
      jenis: 'catatan',
      teks: 'Menulis "jangan hapus" di perintah masih bisa terlanggar. Matikan juga izinnya di pengaturan aplikasi, dan baca rinciannya sebelum menekan setuju.',
    },
    { jenis: 'subjudul', teks: 'Tulis perintah berulangmu' },
    {
      jenis: 'prompt',
      judul: 'Perintah berulang dengan pengaman',
      isi: `Tugas: [lengkapi nomor telepon di daftar-salinan.csv dari catatan rapat]
Kerjakan sendiri dan periksa hasilnya di tiap putaran.

Syarat selesai:
- [Semua 20 nama sudah punya nomor, atau tertulis "kosong"]
- [Tidak ada nama warga yang terlewat atau ganda]

Batas berhenti:
- Berhenti sesudah [5] percobaan walaupun belum lengkap, lalu tulis bagian yang macet.

Tanya aku dulu sebelum:
- [Mengubah berkas asli]
- [Menghapus baris atau berkas]
- [Mengirim pesan ke warga]`,
    },
    {
      jenis: 'paragraf',
      teks: 'Di sini satu agent saja yang memutar pekerjaannya dari awal sampai akhir. Walaupun aplikasimu belum punya pengatur putaran otomatis, pola ini tetap menjaga AI memeriksa hasilnya sebelum berhenti.',
    },

    // Penjelasan tambahan: opsional seluruhnya.
    { jenis: 'subjudul', teks: 'Rincian, kalau perlu' },
    { jenis: 'paragraf', teks: 'Bagian ini boleh dilewati.' },
    {
      jenis: 'rincian',
      judul: 'Jangan terlalu sering ditanya',
      teks: [
        'Kalau setiap langkah kecil meminta persetujuan, orang lama-lama menekan setuju tanpa membaca. Dalam pengukuran Anthropic pada Claude Code, pengguna menyetujui sekitar 93 persen permintaan izin.',
        'Karena itu, taruh pekerjaan rutin di salinan atau ruang kerja terbatas (sandbox) agar jalan sendiri, dan minta AI bertanya hanya untuk tindakan yang sulit dibatalkan.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Batasnya diatur di mana',
      teks: [
        'Di aplikasi seperti Claude, ChatGPT, dan Gemini, izin tiap sambungan atau tool bisa dipilih di pengaturan: boleh jalan langsung, harus bertanya dulu, atau tidak diizinkan.',
        'Pada alat perakit agent dari Anthropic, OpenAI, dan Google, batas jumlah putaran, waktu, atau biaya dipasang di pengaturan program di luar teks perintah.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Panduan Building Effective Agents dan Loop engineering dari Anthropic menjelaskan perlunya syarat selesai yang bisa diperiksa serta batas jumlah putaran atau biaya.',
        'Angka sekitar 93 persen persetujuan izin dan penggunaan ruang terbatas (sandbox) diambil dari tulisan teknik Anthropic, How we contain Claude across products (Mei 2026).',
        'Pembagian guardrail otomatis, jeda human in the loop, serta pembatasan izin terhadap prompt injection dirujuk dari dokumentasi agent OpenAI dan Google Gemini (dicek 31 Desember 2026).',
      ],
    },
    {
      jenis: 'latihan',
      tugas:
        'Tulis satu perintah berulang lengkap dengan syarat selesai, batas berhenti, dan daftar tindakan yang harus ditanyakan dulu.',
      petunjuk: [
        'Pilih satu pekerjaan merapikan daftar atau catatan, lalu buat berkas salinannya.',
        'Tulis syarat selesai yang bisa dihitung jumlahnya, tanpa kata "sampai bagus".',
        'Tentukan batas berhentinya, misalnya paling banyak empat percobaan.',
        'Tulis tiga tindakan yang wajib menanyakan persetujuanmu lebih dulu.',
        'Jalankan di aplikasi AI, lalu cocokkan hasil akhirnya dengan syaratmu.',
      ],
      contoh:
        'Tugas: merekap pesanan kue dari tiga tangkapan pesan ke tabel salinan. Syarat selesai: semua 15 pemesan punya jenis kue, jumlah, dan jam ambil, atau tertulis "tanya pemesan". Batas berhenti: 4 percobaan. Tanya dulu sebelum: mengubah catatan asli, menghapus nama, atau mengirim balasan ke pemesan. Hasilnya 13 baris lengkap dan AI berhenti sambil melapor 2 orang belum menyebut jam ambil.',
    },
  ],
};

export default bab;
