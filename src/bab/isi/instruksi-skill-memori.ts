import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'instruksi-skill-memori',
  nomor: 14,
  judul: 'Instruksi, skill, dan memori: cukup bilang sekali',
  ringkas: 'Cara menitipkan keterangan ke AI supaya tidak kamu ketik di tiap obrolan.',
  menitBaca: 4,
  isi: [
    // Badan utama: harus utuh tanpa bagian istilah tambahan di bawah.
    {
      jenis: 'paragraf',
      teks: 'Obrolan baru biasanya mulai dari kosong. Kemarin kamu bilang kaktusnya jangan disiram, hari ini AI menyiramnya lagi. Setelah pantangannya ditulis di papan, tiap obrolan baru membacanya dulu.',
    },
    {
      jenis: 'istilah',
      kata: 'Instruksi',
      arti: 'Aturan tetap yang kamu tulis sekali dan dibaca AI di awal tiap obrolan, seperti papan tadi. Isinya bahasa, nada, dan pantangan. Di aplikasi namanya Instructions atau Custom instructions.',
    },
    { jenis: 'subjudul', teks: 'Papan yang enak dibaca' },
    {
      jenis: 'pilih',
      judul: 'Ganti papannya, lihat kaktusnya',
      gambar: 'instruksi-skill-memori-papan',
      pilihan: [
        {
          nama: 'Pendek',
          isi: 'Jangan siram kaktus.',
          akibat: 'Satu aturan yang jelas. Kaktusnya dilewati.',
        },
        {
          nama: 'Bertumpuk',
          isi: 'Putar musik. Catat jam. Sapu lantai. Jangan siram kaktus. Siapkan payung. Cek kalender.',
          akibat: 'Aturan pentingnya tertutup. Kaktusnya ikut disiram.',
        },
        {
          nama: 'Berlawanan',
          isi: 'Siram kaktus tiap pagi. Jangan siram kaktus.',
          akibat: 'Yang mana yang diikuti? AI bisa memilih yang salah.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Tulis yang hampir selalu berlaku saja, dan buang aturan lama yang sudah tidak cocok. Papan yang jelas pun kadang terlewat, jadi hal penting tetap kamu cek.',
    },
    { jenis: 'subjudul', teks: 'Skill: panduan satu pekerjaan' },
    { jenis: 'adegan', nama: 'instruksi-skill-memori-bibit' },
    {
      jenis: 'paragraf',
      teks: 'Sekopnya tool: dengan itu AI bisa menggali. Buku panduannya skill: dari situ AI tahu urutannya. Buku surat dan kas tetap tertutup, karena sekarang urusannya menanam.',
    },
    {
      jenis: 'istilah',
      kata: 'Skill',
      arti: 'Panduan untuk satu jenis pekerjaan, seperti buku "tanam" tadi. Isinya langkah, contoh, dan kadang berkas. AI melihat nama dan gunanya dulu, lalu membuka isinya saat dibutuhkan.',
    },
    { jenis: 'subjudul', teks: 'Memori: catatan buatan AI' },
    { jenis: 'adegan', nama: 'instruksi-skill-memori-kucing' },
    {
      jenis: 'paragraf',
      teks: 'Kamu pernah bercerita punya satu kucing, lalu AI mencatatnya. Anaknya lahir, tapi catatannya belum tentu ikut berubah. Kamu yang membetulkan.',
    },
    {
      jenis: 'istilah',
      kata: 'Memori',
      arti: 'Catatan yang dibuat AI dari obrolanmu untuk dipakai di obrolan berikutnya, seperti kertas kuning tadi. Isinya bisa usang atau salah.',
    },
    {
      jenis: 'catatan',
      teks: 'Memori bisa memuat hal pribadi. Sesekali buka daftarnya di pengaturan, lalu hapus yang tidak ingin kamu simpan. Menghapus obrolan belum tentu menghapus memorinya.',
    },
    { jenis: 'subjudul', teks: 'Keterangan ini ditaruh di mana' },
    {
      jenis: 'pilih',
      judul: 'Pindahkan cara rekap kas',
      gambar: 'instruksi-skill-memori-taruh',
      pilihan: [
        {
          nama: 'Instruksi',
          isi: 'Rekap kas: catat yang masuk, catat yang keluar, hitung sisanya.',
          akibat: 'Langkah kas ikut terbaca, padahal kamu cuma minta resep.',
        },
        {
          nama: 'Skill',
          isi: 'Rekap kas: catat yang masuk, catat yang keluar, hitung sisanya.',
          akibat: 'Langkahnya terbuka di obrolan kas. Obrolan resep tetap bersih.',
        },
        {
          nama: 'Memori',
          isi: 'Rekap kas: catat yang masuk, catat yang keluar, hitung sisanya.',
          akibat: 'Yang tercatat mungkin cuma ringkasan. Rekapnya bisa bolong.',
        },
      ],
    },
    {
      jenis: 'daftar',
      butir: [
        'Berlaku di hampir semua obrolan: instruksi. Kamu yang menulis.',
        'Cara mengerjakan satu hal yang berulang: skill. Kamu yang menulis, AI membukanya saat perlu.',
        'Fakta tentangmu yang muncul saat mengobrol: memori. AI yang mencatat, kamu yang memeriksa.',
        'Hanya untuk hari ini: ketik di obrolan saja.',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Semua yang dibaca AI memakan tempat di konteks, seperti di bab 10. Titipkan seperlunya.',
    },
    { jenis: 'subjudul', teks: 'Tulis milikmu' },
    {
      jenis: 'prompt',
      judul: 'Instruksi pendek',
      isi: `Pakai bahasa Indonesia sehari-hari.
Jawab singkat dulu. Rinciannya kalau kuminta.
Jangan pakai [istilah asing tanpa arti].
Kalau tidak yakin, bilang tidak yakin.`,
    },
    {
      jenis: 'prompt',
      judul: 'Skill sederhana',
      isi: `Nama: [rekap-kas-rt]
Dipakai saat: [aku minta rekap iuran atau kas]

Langkah:
1. [Pisahkan uang masuk dan uang keluar]
2. [Hitung sisanya, tunjukkan hitungannya]
3. [Tulis siapa yang belum bayar. Kalau datanya kurang, tanya]

Contoh hasil:
[tempel satu rekap lama yang sudah benar]`,
    },
    {
      jenis: 'paragraf',
      teks: 'Keduanya dipasang di aplikasi AI, tanpa menulis kode. Kalau aplikasimu tidak punya skill, simpan panduannya di aplikasi catatan, lalu tempel saat perlu.',
    },

    // Istilah tambahan: opsional seluruhnya.
    { jenis: 'subjudul', teks: 'Rincian, kalau perlu' },
    { jenis: 'paragraf', teks: 'Bagian ini boleh dilewati.' },
    {
      jenis: 'rincian',
      judul: 'Tempat memasangnya',
      teks: [
        'Claude: instruksi dan memori ada di Settings, lalu Your Claude. Skill bisa dipakai di semua paket, setelah "Code execution and file creation" dinyalakan di Settings, lalu Capabilities.',
        'Skill buatanmu di Claude disiapkan sebagai berkas: satu folder berisi skill.md, lalu foldernya dijadikan ZIP. Unggah lewat Plugins, Add, lalu Upload plugin. Kalau menunya masih Customize, buka Skills di sana.',
        'ChatGPT: instruksi dan memori ada di Settings, lalu Personalization. Di ponsel, instruksinya di Settings, lalu Customize ChatGPT. Skill ada di Plugins, tab Skills, hanya untuk paket Business, Enterprise, Healthcare, dan Edu yang memenuhi syarat.',
        'Gemini: instruksi dan memori ada di Settings, lalu Personal Intelligence. Memori hanya untuk akun Google pribadi. Skill ada di Customize, Skills, Create, lalu Create manually: isi nama, keterangan, dan langkahnya. Skill dan memorinya untuk usia 18 tahun ke atas.',
        'Letak menu ini dicek 31 Desember 2026 dan bisa berpindah.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Kalau skillnya berupa berkas',
      teks: [
        'Berkasnya teks biasa bernama SKILL.md. Bagian atasnya nama dan keterangan, di bawahnya langkah dan contoh.',
        'Keterangan itu yang dibaca AI untuk memutuskan kapan skill dibuka. Sebutkan pekerjaannya dan kapan dipakai.',
        'Skill buatan orang lain bisa membawa suruhan atau program. Baca isinya sebelum memasang.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Dokumentasi Anthropic menjelaskan bahwa nama dan keterangan skill dibaca sejak awal, sedangkan isinya baru dibuka saat cocok.',
        'Dokumentasi Claude Code menulis bahwa aturan yang pendek dan jelas lebih konsisten diikuti, dan aturan yang berlawanan bisa dipilih sembarang.',
        'Cara melihat, membetulkan, dan menghapus memori diambil dari halaman bantuan Claude, ChatGPT, dan Gemini.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Tulis satu instruksi pendek dan satu skill untuk pekerjaan yang sering kamu ulang.',
      petunjuk: [
        'Ingat tiga hal yang selalu kamu ketik ulang. Pilih yang berlaku di semua obrolan untuk instruksi.',
        'Pilih satu pekerjaan berlangkah untuk skill. Sertakan satu contoh hasil yang sudah benar.',
        'Pasang keduanya, lalu buka obrolan baru. Kalau tidak ada skill, tempel panduannya.',
        'Minta pekerjaan itu, lalu di obrolan lain minta hal yang tidak berhubungan.',
        'Buka daftar memorinya. Cari satu catatan yang sudah usang.',
      ],
      contoh:
        'Instruksiku: "Jawab singkat, pakai bahasa sehari-hari." Skillku rekap kas RT, dengan contoh rekap bulan lalu. Di obrolan baru, rekapnya mengikuti contoh. Saat kuminta resep, langkah kasnya tidak ikut. Di memori masih tertulis iuran 15 ribu, jadi kuubah ke 20 ribu.',
    },
  ],
};

export default bab;
