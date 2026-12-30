import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'workflow-dasar',
  nomor: 3,
  judul: 'Workflow dasar',
  ringkas:
    'Rencanakan, kerjakan, periksa, perbaiki. Satu contoh dari awal sampai selesai: menyiapkan acara keluarga.',
  menitBaca: 4,
  isi: [
    {
      jenis: 'istilah',
      kata: 'Workflow',
      arti: 'Alur kerja. Urutan langkah dari mulai sampai selesai.',
    },
    {
      jenis: 'langkah',
      butir: [
        { judul: 'Rencanakan', teks: 'Minta daftar langkahnya dulu, lalu coret dan tambah.' },
        { judul: 'Kerjakan', teks: 'Satu bagian saja sampai beres.' },
        { judul: 'Periksa', teks: 'Cocokkan nama, angka, dan tanggal.' },
        { judul: 'Perbaiki', teks: 'Sebut yang salah, lalu periksa lagi.' },
      ],
    },
    { jenis: 'subjudul', teks: 'Rencanakan: kumpul keluarga' },
    { jenis: 'adegan', nama: 'workflow-dasar-kulkas' },
    {
      jenis: 'paragraf',
      teks: 'Misalnya kamu mengurus makan siang untuk 20 orang dengan dana Rp1.000.000. Minta rencananya dulu. Membaca daftarnya membuatmu ingat hal yang AI tidak tahu.',
    },
    {
      jenis: 'prompt',
      judul: 'Minta rencana dulu',
      isi: `Aku mengurus acara kumpul keluarga di rumah, hari Minggu jam 11 sampai 3 sore. Yang datang 20 orang, 5 di antaranya anak-anak dan 2 lansia. Dana Rp1.000.000.
Jangan kerjakan apa pun dulu. Buat daftar hal yang harus disiapkan, urut dari yang paling perlu dikerjakan lebih awal. Tanyakan kalau ada keterangan yang kurang.`,
    },
    { jenis: 'subjudul', teks: 'Kerjakan satu bagian dulu' },
    {
      jenis: 'geser',
      judul: 'Geser: kapan kamu mulai memeriksa?',
      gambar: 'workflow-dasar-udang',
      kendali: 'Seberapa awal kamu memeriksa',
      ujung: ['Di akhir', 'Dari awal'],
      tahap: [
        {
          perintah: 'Susun menu, daftar belanja, jadwal masak, dan undangan sekaligus.',
          akibat: 'Ada tante yang pantang udang. Keempatnya harus diulang.',
        },
        {
          perintah: 'Susun menu, daftar belanja, dan jadwal masak dulu. Undangan nanti.',
          akibat: 'Undangan selamat. Tiga bagian lain tetap harus diulang.',
        },
        {
          perintah: 'Susun menu dan daftar belanja dulu. Jadwal dan undangan nanti.',
          akibat: 'Tinggal menu dan belanja yang diulang.',
        },
        {
          perintah: 'Susun menunya dulu. Yang lain menunggu sampai menunya kusetujui.',
          akibat: 'Udangnya ketahuan di menu. Cukup satu bagian yang diganti.',
        },
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Kapan boleh langsung saja',
      teks: [
        'Mengubah satu kalimat jadi lebih sopan cukup diminta langsung. Pakai alur lengkap kalau bagiannya saling bergantung, atau kalau salahnya merepotkan: uang keluar, orang lain terlibat, atau pesan yang tidak bisa ditarik.',
        'Kalau kamu sendiri belum bisa membayangkan hasil jadinya, mulai dari rencana.',
      ],
    },
    { jenis: 'subjudul', teks: 'Periksa, lalu perbaiki' },
    { jenis: 'adegan', nama: 'workflow-dasar-timbang' },
    {
      jenis: 'paragraf',
      teks: 'AI tidak tahu harga di pasar dekat rumahmu. Cek sendiri beberapa harga utama. Kalau ada yang meleset, beri tahu apa yang berubah dan apa yang harus tetap.',
    },
    {
      jenis: 'prompt',
      judul: 'Minta perbaikan yang tepat sasaran',
      isi: `Harga ayam di tempatku [harga] per kilo, jadi total belanja melewati Rp1.000.000.
Ubah menunya supaya muat di dana. Sayur dan nasi jangan diubah. Tunjukkan apa saja yang kamu ganti dan hitungan totalnya.`,
    },
    {
      jenis: 'catatan',
      teks: 'Hasil hitungan AI tetap perlu diulang. Penjumlahan yang terlihat rapi pun bisa salah.',
    },
    {
      jenis: 'paragraf',
      teks: 'Putaran ini yang membuat benang layang-layangmu tetap di tangan. Kalau dilewati, AI yang menentukan hasilnya, padahal kamu yang menanggung akibatnya.',
    },
    { jenis: 'subjudul', teks: 'Kalau tidak selesai-selesai' },
    {
      jenis: 'pilih',
      judul: 'Pilih mana yang paling penting',
      gambar: 'workflow-dasar-tamu',
      pilihan: [
        {
          nama: 'Semua penting',
          isi: 'Dana jangan lewat, lauknya tiga macam, dan porsinya cukup untuk 20 orang.',
          akibat: 'AI memilih sendiri, dan enam orang tidak kebagian.',
        },
        {
          nama: 'Dana',
          isi: 'Yang utama dana jangan lewat dan porsi cukup untuk 20 orang. Lauk boleh dua macam.',
          akibat: 'Semua kebagian dan dananya cukup. Lauknya berkurang satu.',
        },
        {
          nama: 'Lauk',
          isi: 'Yang utama lauk tiga macam dan porsi cukup untuk 20 orang. Kalau dana lewat, tulis berapa kurangnya.',
          akibat: 'Semua kebagian tiga lauk. Kamu tahu patungannya harus ditambah.',
        },
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Boleh dikerjakan sendiri',
      teks: [
        'Mengganti satu kata di pesan undangan lebih cepat daripada meminta AI menulis ulang semuanya.',
      ],
    },
    {
      jenis: 'latihan',
      tugas:
        'Pakai alur ini untuk satu urusanmu minggu ini, misalnya rencana bersih-bersih rumah atau jadwal belajar.',
      petunjuk: [
        'Minta rencananya saja dulu, lalu ubah minimal satu hal.',
        'Kerjakan satu bagian.',
        'Temukan minimal satu hal yang tidak cocok dengan keadaanmu.',
        'Minta perbaikan dengan menyebut bagian yang salah.',
      ],
      contoh:
        'Urusan: jadwal bersih-bersih. AI menaruh semua pekerjaan berat di hari Sabtu. Setelah diperiksa, ternyata Sabtu pagi ada urusan lain. Perbaikannya: "Pindahkan cuci karpet ke Minggu, dan hari kerja maksimal 20 menit."',
    },
  ],
};

export default bab;
