import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'edit-video',
  nomor: 4,
  judul: 'Praktik edit video',
  ringkas: 'Potong, susun, beri teks, atau beri suara. Ambil yang kamu butuhkan saja.',
  menitBaca: 4,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Alurnya: buka, potong, susun, beri teks atau suara, lalu simpan. Lewati yang tidak perlu.',
    },
    {
      jenis: 'modul',
      judul: 'Buka videonya',
      siapkan: 'Video yang sudah kamu rekam.',
      hasil: 'Videomu terbuka dan siap diedit.',
    },
    {
      jenis: 'pilih',
      judul: 'Kamu mau apa dulu?',
      gambar: 'edit-video-alat',
      pilihan: [
        {
          nama: 'Potong',
          isi: 'Buka videonya di galeri ponsel, lalu ketuk Edit.',
          akibat: 'Satu video cukup diedit di galeri. Belum perlu AI.',
        },
        {
          nama: 'Gabung',
          isi: 'Buka CapCut, ketuk New project, pilih videonya, lalu Add. Di iPhone, iMovie juga bisa.',
          akibat: 'Videonya masuk ke aplikasi edit. AI-nya bisa membuat teks.',
        },
        {
          nama: 'Cari ide',
          isi: 'Buka chatbot, lalu ceritakan bahan yang kamu punya.',
          akibat: 'Chatbot menulis idenya. Videonya tetap kamu ubah sendiri.',
        },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Klip',
      arti: 'Satu potong rekaman. Video biasanya gabungan beberapa klip.',
    },
    {
      jenis: 'prompt',
      judul: 'Tanya letak tombolnya',
      isi: `Aku memakai aplikasi [nama aplikasi] di [Android atau iPhone]. Aku mau [memotong awal video].
Tulis langkahnya dan nama tombolnya. Kalau tidak yakin tombolnya masih ada, bilang.`,
    },
    {
      jenis: 'modul',
      judul: 'Potong awal dan akhir video',
      siapkan: 'Satu video di galeri ponselmu.',
      hasil: 'Video lebih pendek dan langsung ke momennya.',
    },
    { jenis: 'adegan', nama: 'edit-video-ujung' },
    {
      jenis: 'langkah',
      butir: [
        {
          judul: 'Buka',
          teks: 'Pilih videonya di galeri, lalu ketuk Edit. Gambar kecil yang berjajar adalah isi videomu dari awal sampai akhir.',
        },
        { judul: 'Geser ujung kiri', teks: 'Berhenti saat momennya mulai.' },
        { judul: 'Geser ujung kanan', teks: 'Berhenti saat momennya selesai.' },
        { judul: 'Simpan', teks: 'Pilih salinan kalau ditawari, supaya aslinya tetap utuh.' },
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Kalau mau dipotong AI',
      teks: [
        'Di CapCut namanya Auto Cut, kalau tersedia. Tonton sampai habis, karena momen penting bisa ikut terbuang.',
      ],
    },
    {
      jenis: 'modul',
      judul: 'Susun beberapa klip',
      siapkan: 'Tiga sampai enam klip atau foto.',
      hasil: 'Satu video yang mudah diikuti.',
    },
    {
      jenis: 'urut',
      judul: 'Susun videonya, lalu lihat penontonnya',
      gambar: 'edit-video-layar',
      awal: 'Layarnya masih kosong. Ketuk potongan yang mau tampil duluan.',
      potongan: [
        {
          nama: 'Papan nama',
          isi: '"Mampir, di sebelah pos ronda."',
          akibat: 'Penonton tahu tempatnya.',
        },
        {
          nama: 'Kuah mengepul',
          isi: '"Lapar pagi-pagi?"',
          akibat: 'Penonton mulai menelan ludah.',
        },
        {
          nama: 'Tuang kuah',
          isi: '"Soto ayam kami dimasak sejak subuh."',
          akibat: 'Penonton tahu apa yang dijual.',
        },
      ],
      selesai: {
        '120': 'Lapar dulu, baru alamatnya. Penonton tahu harus ke mana.',
        '210': 'Sapaan "Lapar?" baru muncul setelah sotonya lewat.',
        '012': 'Alamatnya lewat duluan. Penonton bertanya: tadi di mana?',
        '021': 'Diajak mampir duluan. Penonton bertanya: ini warung apa?',
        '102': 'Diajak mampir sebelum melihat soto. Akhirnya lupa alamat.',
        '201': 'Sapaan "Lapar?" jadi penutup. Penonton menunggu lanjutannya.',
      },
    },
    {
      jenis: 'prompt',
      judul: 'Minta usulan urutan',
      isi: `Aku punya klip dan foto ini: [tulis isinya satu per satu, beri nomor]. Penontonnya [siapa].
Usulkan urutannya untuk video [30] detik. Tulis nomor bahan dan lamanya. Pakai bahan yang ada saja.`,
    },
    {
      jenis: 'paragraf',
      teks: 'Di CapCut, ketuk New project, pilih klipnya, lalu Add. Tahan satu klip, lalu geser ke urutannya.',
    },
    {
      jenis: 'modul',
      judul: 'Beri teks yang terbaca',
      siapkan: 'Video yang ada suara orangnya.',
      hasil: 'Video yang jelas walau tanpa suara.',
    },
    {
      jenis: 'paragraf',
      teks: 'Buka videonya di CapCut, ketuk Captions, lalu Auto captions. AI mendengarkan videonya, lalu menuliskan ucapannya. Betulkan yang salah dengar.',
    },
    { jenis: 'adegan', nama: 'edit-video-tonton' },
    {
      jenis: 'modul',
      judul: 'Beri musik atau suara',
      siapkan: 'Video di aplikasi edit.',
      hasil: 'Suara yang pas dengan panjang videonya.',
    },
    {
      jenis: 'paragraf',
      teks: 'Untuk musik di CapCut, ketuk Audio, lalu Sounds. Untuk penjelasan, minta AI menulis kalimatnya.',
    },
    {
      jenis: 'prompt',
      judul: 'Buat kalimat yang enak diucapkan',
      isi: `Buat kalimat untuk dibacakan di video [45] detik tentang [topik]. Penontonnya [siapa].
Faktanya hanya ini: [tulis faktanya]. Pakai kalimat pendek dan jangan menambah klaim lain.`,
    },
    { jenis: 'adegan', nama: 'edit-video-naskah' },
    {
      jenis: 'paragraf',
      teks: 'Rekam di tempat sepi, lalu masukkan ke aplikasi edit. Kalau memakai suara AI, dengarkan sampai habis. Jangan meniru suara orang lain tanpa izin.',
    },
    {
      jenis: 'modul',
      judul: 'Tonton, simpan, lalu kirim',
      siapkan: 'Video yang selesai diedit.',
      hasil: 'Video ada di galeri, siap dikirim.',
    },
    {
      jenis: 'langkah',
      butir: [
        {
          judul: 'Tonton sampai habis',
          teks: 'Cek nama, tanggal, dan alamat. Cari juga pelat nomor yang ikut terekam.',
        },
        { judul: 'Simpan', teks: 'Di CapCut, ketuk Export. Hasilnya masuk ke galeri.' },
        { judul: 'Kirim', teks: 'Buka dari galeri, lalu bagikan.' },
      ],
    },
    {
      jenis: 'catatan',
      teks: 'Minta izin sebelum menampilkan wajah orang, apalagi anak-anak. Pakai musik yang memang boleh kamu pakai.',
    },
    {
      jenis: 'latihan',
      tugas: 'Pilih satu video lama di ponselmu, lalu kerjakan satu bagian saja.',
      petunjuk: [
        'Belum pernah mengedit? Mulai dari "Potong awal dan akhir video".',
        'Minta satu orang menontonnya. Tanya apa yang ia tangkap.',
      ],
      contoh:
        'Video tanaman di teras kupotong dari 40 menjadi 15 detik. Adikku langsung tahu mana yang berbunga.',
    },
  ],
};

export default bab;
