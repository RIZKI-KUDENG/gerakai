import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'edit-video',
  nomor: 4,
  judul: 'Praktik edit video',
  ringkas: 'Buat video pendek dari naskah sampai revisi, dengan AI membantu di tiap tahap.',
  menitBaca: 4,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Mulai dari video 30 sampai 60 detik, misalnya mengenalkan warung. AI membantu di tiap tahap, tapi bahan asli dan pilihannya tetap darimu.',
    },
    { jenis: 'subjudul', teks: '1. Naskah' },
    {
      jenis: 'istilah',
      kata: 'Naskah',
      arti: 'Tulisan berisi apa yang diucapkan dan apa yang terlihat.',
    },
    { jenis: 'adegan', nama: 'edit-video-naskah' },
    {
      jenis: 'paragraf',
      teks: 'Baca keras sambil melihat jam. Memotong naskah jauh lebih gampang daripada memotong video yang sudah jadi.',
    },
    {
      jenis: 'prompt',
      judul: 'Buat naskah video pendek',
      isi: `Buat naskah video 45 detik untuk mengenalkan [nama usaha atau acara]. Penontonnya [siapa].
Fakta yang boleh dipakai hanya ini: [tulis faktanya].
Buat tabel: nomor adegan, lama dalam detik, gambar yang tampil, kalimat yang diucapkan. Kalimatnya pendek dan enak dibaca keras. Jangan menambah klaim yang tidak ada di faktaku.`,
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
      jenis: 'rincian',
      judul: 'Kalau adegannya terasa penuh',
      teks: [
        'Tiap adegan cukup satu gambar dan satu kalimat. Kalau butuh dua kalimat panjang, pecah jadi dua adegan.',
        'Kalau AI menulis "rekaman dari udara" dan kamu tidak punya alatnya, minta diganti.',
      ],
    },
    { jenis: 'subjudul', teks: '2. Suara' },
    {
      jenis: 'istilah',
      kata: 'Voice over',
      arti: 'Suara narasi di atas gambar. Pembicaranya tidak harus terlihat.',
    },
    { jenis: 'adegan', nama: 'edit-video-suara' },
    {
      jenis: 'paragraf',
      teks: 'Rekam sendiri atau pakai suara AI. Dengarkan sampai habis, terutama nama dan angka. Jangan meniru suara orang lain tanpa izin.',
    },
    { jenis: 'subjudul', teks: '3. Kumpulkan bahan' },
    {
      jenis: 'prompt',
      judul: 'Daftar gambar yang harus diambil',
      isi: `Ini naskah videoku: [tempel naskah].
Buat daftar foto dan rekaman yang perlu aku ambil dengan ponsel, urut per adegan. Untuk tiap bahan, beri saran sudut pengambilan yang mudah dilakukan orang biasa.`,
    },
    { jenis: 'subjudul', teks: '4. Susun lapis demi lapis' },
    {
      jenis: 'racik',
      judul: 'Tambahkan lapisannya',
      gambar: 'edit-video-lapis',
      sisa: 'Lapisannya belum lengkap. Mulai dari suara lebih gampang.',
      awal: 'Detik 1 sampai 5.',
      bahan: [
        {
          nama: 'Suara',
          isi: 'Terdengar: "Lapar pagi-pagi?"',
          akibat: 'Suara jadi patokan panjang adegan.',
        },
        {
          nama: 'Gambar',
          isi: 'Terlihat: kuah soto mengepul.',
          akibat: 'Gambarnya cocok dengan kalimatnya.',
        },
        {
          nama: 'Teks',
          isi: 'Tertulis: "Soto ayam, buka jam 6".',
          akibat: 'Yang menonton tanpa suara tetap paham.',
        },
        {
          nama: 'Musik',
          isi: 'Musik pelan di belakang.',
          akibat: 'Kecilkan sampai narasinya tetap jelas.',
        },
      ],
      lengkap: 'Empat lapis untuk lima detik. Berikutnya tinggal mengulang.',
    },
    {
      jenis: 'catatan',
      teks: 'Minta izin sebelum menampilkan wajah orang, apalagi anak-anak. Pakai musik yang memang boleh kamu pakai.',
    },
    {
      jenis: 'rincian',
      judul: 'Bingung mencari tombol atau bahan?',
      teks: [
        'Tanya AI dengan menyebut nama aplikasimu dan apa yang mau kamu lakukan. Jawabannya bisa mengacu ke tampilan lama. Kalau menunya tidak ada, kirim tangkapan layar.',
        'Beri nama tiap foto dan rekaman sesuai nomor adegannya, misalnya "03-dapur".',
      ],
    },
    { jenis: 'subjudul', teks: '5. Tonton, lalu revisi' },
    { jenis: 'adegan', nama: 'edit-video-tonton' },
    {
      jenis: 'paragraf',
      teks: 'Tonton di ponsel seperti penonton biasa, lalu catat masalah beserta detiknya. AI biasanya tidak melihat hasil editanmu, jadi ceritakan. Beberapa putaran itu wajar.',
    },
    {
      jenis: 'prompt',
      judul: 'Ubah catatan tontonan jadi daftar revisi',
      isi: `Ini catatanku setelah menonton videoku: [tempel catatan beserta detiknya].
Urutkan dari yang paling mengganggu penonton. Untuk tiap masalah, sarankan perbaikan yang bisa kulakukan di [nama aplikasi edit].`,
    },
    {
      jenis: 'cerita',
      teks: 'Penulis panduan ini pernah membuat video peluncuran sebuah aplikasi pelabuhan. Ada naskah, suara buatan AI, serta ratusan foto dan video sebagai bahan. Videonya melewati beberapa kali revisi.',
    },
    { jenis: 'subjudul', teks: 'Cek sebelum dibagikan' },
    {
      jenis: 'daftar',
      butir: [
        'Nama, tanggal, alamat, dan angkanya benar.',
        'Tidak ada pelat nomor atau isi layar ponsel yang ikut terekam.',
        'Semua orang yang tampil sudah mengizinkan.',
        'Tegak untuk status ponsel, mendatar untuk layar lebar. Tentukan sebelum memotret.',
      ],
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
      contoh:
        'Topik: tanaman di teras. Adegan 1 (7 detik) foto seluruh teras, adegan 2 sampai 4 foto dekat tiap tanaman, adegan 5 rekaman sedang menyiram. Revisi: teks di detik 12 terlalu kecil, jadi diperbesar.',
    },
  ],
};

export default bab;
