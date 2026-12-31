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
          akibat: 'Tidak ada ukuran sempurna. AI bisa membongkar ulang terus.',
        },
        {
          nama: '4 baris terisi',
          isi: 'Salin nomor dari catatan sampai ke-4 nama terisi. Jangan menebak.',
          akibat: 'Keempat baris bisa dihitung. Begitu lengkap, AI berhenti.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Kata "sampai bagus" bisa membuat ia berhenti asal atau mengulang terus. Tulis ukuran yang bisa dihitung, misalnya semua 20 nama sudah punya nomor, atau tertulis "kosong" bila tidak ditemukan.',
    },
    { jenis: 'subjudul', teks: 'Pasang batas berhenti' },
    { jenis: 'adegan', nama: 'loop-pengaman-batas' },
    {
      jenis: 'paragraf',
      teks: 'Kadang satu bahan memang rusak atau belum ada. Tulis batas percobaan supaya AI berhenti dan melaporkan bagian yang macet. Batas biaya perlu dipasang di pengaturan aplikasinya, kalau ada.',
    },
    { jenis: 'subjudul', teks: 'Pasang rem sebelum jalan' },
    {
      jenis: 'racik',
      judul: 'Nyalakan tiga pengaman di meja kerja',
      gambar: 'loop-pengaman-rem',
      sisa: 'Belum semua pengaman menyala. Sisanya masih terbuka untuk AI.',
      awal: 'Rapikan daftar iuran ini sampai semua baris terisi.',
      bahan: [
        {
          nama: 'Salinan',
          isi: 'Ini salinannya, yang asli kusimpan.',
          akibat: 'Berkas asli aman di rak. Salah pun mudah diulang.',
        },
        {
          nama: 'Batasi izin',
          isi: 'Izin menghapus sudah kumatikan di pengaturan.',
          akibat: 'Tombol hapus terkunci, walaupun AI mencoba menekannya.',
        },
        {
          nama: 'Tanya dulu',
          isi: 'Izin mengirim kusetel harus bertanya dulu.',
          akibat: 'Pesan tertahan di meja sampai kamu menyetujuinya.',
        },
      ],
      lengkap: 'AI bebas mengulang di salinan, dan berhenti saat perlu izinmu.',
    },
    {
      jenis: 'paragraf',
      teks: 'Biarkan ia mengulang sendiri di salinan dengan izin sekecil mungkin. Sebelum mengirim pesan, menghapus berkas, atau membayar, ia wajib berhenti menunggu keputusanmu.',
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
      teks: 'Di tiap putaran, AI bisa membaca email atau halaman baru tanpa kamu lihat. Kalau satu saja berisi suruhan titipan (prompt injection, bab 6), ia bisa mengira itu perintahmu. Izin uang yang dikunci sejak awal menahannya.',
    },
    {
      jenis: 'catatan',
      teks: 'Menulis "jangan hapus" di perintah masih bisa terlanggar. Kalau aplikasimu punya pilihannya, matikan izin itu di pengaturan. Kalau tidak ada, beri AI salinannya saja, dan baca rinciannya sebelum menekan setuju.',
    },
    { jenis: 'subjudul', teks: 'Tulis perintah berulangmu' },
    {
      jenis: 'prompt',
      judul: 'Perintah berulang dengan pengaman',
      isi: `Tugas: [lengkapi nomor telepon di daftar-salinan.csv dari catatan rapat]
Kerjakan sendiri dan periksa hasilnya di tiap putaran.

Syarat selesai:
- [Semua 20 nama punya nomor yang disalin dari catatan. Yang tidak ada ditulis "kosong", jangan ditebak]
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
      teks: 'Di sini satu agent saja yang memutar pekerjaannya dari awal sampai akhir. Kalau aplikasimu tidak mengulang sendiri, pola ini tetap membantu AI memeriksa hasilnya. Pemeriksaannya bisa keliru, jadi cocokkan sendiri hasil akhirnya dengan syaratmu.',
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
        'Pilihannya berbeda di tiap aplikasi. Di Claude, tiap tool bisa jalan langsung, bertanya dulu, atau diblokir. Di ChatGPT dan Gemini, kamu mengatur kapan ia harus bertanya, tetapi pilihan memblokir satu tindakan belum tentu ada.',
        'Pada alat perakit agent, batasnya dipasang di pengaturan program. Anthropic punya batas putaran dan biaya, OpenAI batas putaran, dan Google batas jumlah panggilan ke model.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Syarat selesai yang bisa diperiksa dan batas putaran dirujuk dari dua tulisan Anthropic: Building effective agents (Desember 2024) dan Loop engineering: Getting started with loops (Juni 2026). Batas biaya dirujuk dari dokumentasi Claude Agent SDK.',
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
