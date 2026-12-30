import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'edit-video',
  nomor: 4,
  judul: 'Praktik edit video',
  ringkas: 'Buat video pendek dari naskah sampai revisi, dengan AI membantu di tiap tahap.',
  menitBaca: 5,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Jangan berharap satu perintah langsung menghasilkan video yang pas. Ada alat yang bisa membuat klip dari teks, tapi video yang bercerita tentang usahamu atau acaramu butuh bahan asli dan pilihanmu. AI berguna sebagai asisten di tiap tahap.',
    },
    {
      jenis: 'cerita',
      teks: 'Penulis panduan ini pernah membuat video peluncuran sebuah aplikasi pelabuhan. Ada naskah, suara buatan AI, serta ratusan foto dan video sebagai bahan. Videonya melewati beberapa kali revisi.',
    },
    {
      jenis: 'paragraf',
      teks: 'Untuk latihan, ambil yang kecil: video 30 sampai 60 detik. Misalnya mengenalkan warung, atau merangkum acara keluarga. Kamu butuh ponsel dan satu aplikasi edit video. Pakai aplikasi apa saja yang sudah kamu punya.',
    },
    { jenis: 'subjudul', teks: '1. Naskah' },
    {
      jenis: 'istilah',
      kata: 'Naskah',
      arti: 'Tulisan berisi apa yang akan diucapkan dan apa yang terlihat di layar.',
    },
    {
      jenis: 'prompt',
      judul: 'Buat naskah video pendek',
      isi: `Buat naskah video 45 detik untuk mengenalkan [nama usaha atau acara]. Penontonnya [siapa].
Fakta yang boleh dipakai hanya ini: [tulis faktanya].
Buat tabel: nomor adegan, lama dalam detik, gambar yang tampil, kalimat yang diucapkan. Kalimatnya pendek dan enak dibaca keras. Jangan menambah klaim yang tidak ada di faktaku.`,
    },
    {
      jenis: 'paragraf',
      teks: 'Baca naskahnya dengan suara keras sambil melihat jam. Kalimat yang membuatmu tersandung perlu diganti. Kalau kepanjangan, potong sekarang. Memotong naskah jauh lebih gampang daripada memotong video yang sudah disusun.',
    },
    { jenis: 'subjudul', teks: 'Contoh isi naskah' },
    {
      jenis: 'paragraf',
      teks: 'Supaya terbayang, ini potongan naskah untuk video warung soto karangan.',
    },
    {
      jenis: 'daftar',
      butir: [
        'Adegan 1, 5 detik. Gambar: kuah mengepul. Suara: "Lapar pagi-pagi?"',
        'Adegan 2, 8 detik. Gambar: tangan menuang kuah ke mangkuk. Suara: "Soto ayam kami dimasak sejak subuh."',
        'Adegan 3, 6 detik. Gambar: papan nama warung. Suara: "Mampir, di sebelah pos ronda."',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Tiap baris punya satu gambar dan satu kalimat. Kalau satu adegan butuh dua kalimat panjang, pecah jadi dua adegan. Lihat juga apakah gambarnya bisa kamu ambil sendiri. Kalau AI menulis "rekaman dari udara" dan kamu tidak punya alatnya, minta diganti.',
    },
    { jenis: 'subjudul', teks: '2. Suara' },
    {
      jenis: 'paragraf',
      teks: 'Kamu bisa merekam suara sendiri atau memakai suara buatan AI.',
    },
    {
      jenis: 'istilah',
      kata: 'Voice over',
      arti: 'Suara narasi yang diputar di atas gambar. Pembicaranya tidak harus terlihat.',
    },
    {
      jenis: 'paragraf',
      teks: 'Kalau memakai suara AI, dengarkan sampai habis. Nama orang, nama tempat, singkatan, dan angka sering dibaca aneh. Akali dengan menulisnya seperti cara diucapkan, misalnya "er te lima" untuk "RT 5". Jangan meniru suara orang lain tanpa izin.',
    },
    { jenis: 'subjudul', teks: '3. Kumpulkan bahan' },
    {
      jenis: 'paragraf',
      teks: 'Buat daftar gambar yang dibutuhkan dari tabel naskah, lalu potret atau rekam yang belum ada. Kumpulkan semuanya dalam satu folder. Beri nama sesuai nomor adegan, misalnya "03-dapur". Ini menghemat banyak waktu saat menyusun.',
    },
    {
      jenis: 'prompt',
      judul: 'Daftar gambar yang harus diambil',
      isi: `Ini naskah videoku: [tempel naskah].
Buat daftar foto dan rekaman yang perlu aku ambil dengan ponsel, urut per adegan. Untuk tiap bahan, beri saran sudut pengambilan yang mudah dilakukan orang biasa.`,
    },
    {
      jenis: 'catatan',
      teks: 'Minta izin sebelum menampilkan wajah orang, apalagi anak-anak. Pakai musik yang memang boleh kamu pakai.',
    },
    { jenis: 'subjudul', teks: '4. Susun' },
    {
      jenis: 'langkah',
      butir: [
        { judul: 'Pasang suara', teks: 'Masukkan voice over lebih dulu. Suara jadi patokan panjang tiap adegan.' },
        { judul: 'Tempel gambar', teks: 'Taruh foto atau rekaman di atas kalimat yang cocok.' },
        { judul: 'Tambah teks', teks: 'Tulis kata kunci di layar. Banyak orang menonton tanpa suara.' },
        { judul: 'Musik terakhir', teks: 'Kecilkan sampai kalimat narasi tetap jelas.' },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Bingung mencari tombol? Tanya AI dengan menyebut nama aplikasimu dan apa yang mau kamu lakukan. Jawabannya bisa mengacu ke tampilan lama. Kalau menu yang disebut tidak ada, kirim tangkapan layar dan bilang menunya tidak ketemu.',
    },
    { jenis: 'subjudul', teks: '5. Tonton ulang' },
    {
      jenis: 'paragraf',
      teks: 'Tonton dari awal tanpa berhenti, di ponsel, seperti penonton biasa. Setelah itu tonton lagi dan catat tiap masalah beserta detiknya. Coba juga tonton tanpa suara. Kalau bisa, minta satu orang lain menonton dan tanya apa yang ia tangkap.',
    },
    { jenis: 'subjudul', teks: '6. Revisi' },
    {
      jenis: 'paragraf',
      teks: 'AI biasanya tidak melihat hasil editanmu, jadi ceritakan masalahnya dengan jelas. Perbaiki yang paling mengganggu dulu, lalu tonton lagi. Beberapa putaran itu wajar.',
    },
    {
      jenis: 'prompt',
      judul: 'Ubah catatan tontonan jadi daftar revisi',
      isi: `Ini catatanku setelah menonton videoku: [tempel catatan beserta detiknya].
Urutkan dari yang paling mengganggu penonton. Untuk tiap masalah, sarankan perbaikan yang bisa kulakukan di [nama aplikasi edit].`,
    },
    { jenis: 'subjudul', teks: 'Daftar cek sebelum video dibagikan' },
    {
      jenis: 'daftar',
      butir: [
        'Nama, tanggal, alamat, dan angka di layar sudah benar.',
        'Teks tidak tertutup tombol aplikasi tempat video akan diunggah.',
        'Tidak ada data pribadi yang ikut terekam, seperti pelat nomor atau isi layar ponsel.',
        'Semua orang yang tampil sudah mengizinkan.',
        'Ukuran video cocok, tegak untuk status ponsel atau mendatar untuk layar lebar.',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Tentukan ukuran tegak atau mendatar sejak sebelum memotret. Mengubahnya di akhir sering membuat bagian penting terpotong.',
    },
    {
      jenis: 'latihan',
      tugas: 'Buat video 30 detik tentang satu tempat atau benda di sekitarmu.',
      petunjuk: [
        'Tulis tiga atau empat fakta, lalu minta AI menyusun naskahnya.',
        'Siapkan paling banyak enam gambar.',
        'Ikuti urutan: suara, gambar, teks, musik.',
        'Tonton ulang dan lakukan minimal satu revisi.',
      ],
      contoh: 'Topik: tanaman di teras. Adegan 1 (7 detik) foto seluruh teras, adegan 2 sampai 4 foto dekat tiap tanaman, adegan 5 rekaman sedang menyiram. Revisi: teks di detik 12 terlalu kecil, jadi diperbesar.',
    },
  ],
};

export default bab;
