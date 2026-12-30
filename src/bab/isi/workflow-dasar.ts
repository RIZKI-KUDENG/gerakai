import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'workflow-dasar',
  nomor: 3,
  judul: 'Workflow dasar',
  ringkas: 'Rencanakan, kerjakan, periksa, perbaiki. Satu contoh dari awal sampai selesai: menyiapkan acara keluarga.',
  menitBaca: 5,
  isi: [
    {
      jenis: 'istilah',
      kata: 'Workflow',
      arti: 'Alur kerja. Urutan langkah yang kamu ikuti dari mulai sampai selesai.',
    },
    {
      jenis: 'paragraf',
      teks: 'Untuk hal kecil, satu pertanyaan sudah cukup. Untuk pekerjaan yang punya banyak bagian, minta semuanya sekaligus biasanya menghasilkan jawaban yang dangkal dan susah dicek. Lebih enak dipecah. Ini alur yang bisa kamu pakai untuk hampir apa saja.',
    },
    {
      jenis: 'langkah',
      butir: [
        {
          judul: 'Rencanakan',
          teks: 'Ceritakan tujuanmu dan minta AI menyusun daftar langkah. Belum perlu ada hasil. Baca rencananya, coret yang tidak perlu, tambahkan yang terlewat.',
        },
        {
          judul: 'Kerjakan',
          teks: 'Minta AI mengerjakan satu bagian dulu. Setelah bagian itu beres, baru lanjut.',
        },
        {
          judul: 'Periksa',
          teks: 'Baca hasilnya dengan teliti. Cocokkan nama, angka, tanggal, dan apa saja yang bisa berakibat kalau salah.',
        },
        {
          judul: 'Perbaiki',
          teks: 'Sebutkan apa yang salah dan apa yang kamu mau. Lalu periksa lagi. Berhenti kalau hasilnya sudah cukup untuk keperluanmu.',
        },
      ],
    },
    { jenis: 'subjudul', teks: 'Contoh: acara kumpul keluarga' },
    {
      jenis: 'paragraf',
      teks: 'Misalnya kamu kebagian mengurus acara kumpul keluarga. Ada 20 orang, di rumah, hari Minggu siang. Dana patungan Rp1.000.000. Kita jalankan alurnya.',
    },
    { jenis: 'subjudul', teks: 'Rencanakan' },
    {
      jenis: 'prompt',
      judul: 'Minta rencana dulu',
      isi: `Aku mengurus acara kumpul keluarga di rumah, hari Minggu jam 11 sampai 3 sore. Yang datang 20 orang, 5 di antaranya anak-anak dan 2 lansia. Dana Rp1.000.000.
Jangan kerjakan apa pun dulu. Buat daftar hal yang harus disiapkan, urut dari yang paling perlu dikerjakan lebih awal. Tanyakan kalau ada keterangan yang kurang.`,
    },
    {
      jenis: 'paragraf',
      teks: 'Anggap AI memberi daftar: konfirmasi tamu, menu, belanja, tempat duduk, hiburan anak, dan dekorasi. Kamu membacanya lalu sadar dekorasi tidak perlu. Kamu juga ingat ada tante yang tidak bisa makan udang. Sampaikan dua hal itu.',
    },
    { jenis: 'subjudul', teks: 'Kerjakan' },
    {
      jenis: 'paragraf',
      teks: 'Sekarang ambil satu bagian: menu. Tulis "Susun menu makan siang untuk 20 orang, tanpa udang, ada yang empuk untuk lansia. Sertakan daftar belanja dan perkiraan jumlahnya." Belanja, jadwal, dan pesan undangan menyusul setelah menu disetujui.',
    },
    { jenis: 'subjudul', teks: 'Periksa' },
    {
      jenis: 'paragraf',
      teks: 'Di sini kamu yang paling berperan. AI tidak tahu harga di pasar dekat rumahmu, jadi perkiraan biayanya bisa jauh meleset. Cek beberapa harga utama sendiri. Hitung ulang totalnya dengan kalkulator. Tanya diri sendiri: apakah nasi sebanyak itu cukup? Apakah kompor di rumah sanggup?',
    },
    { jenis: 'subjudul', teks: 'Perbaiki' },
    {
      jenis: 'paragraf',
      teks: 'Ternyata ayam lebih mahal dari perkiraan. Kamu tidak perlu mulai dari nol. Cukup beri tahu apa yang berubah.',
    },
    {
      jenis: 'prompt',
      judul: 'Minta perbaikan yang tepat sasaran',
      isi: `Harga ayam di tempatku [harga] per kilo, jadi total belanja melewati Rp1.000.000.
Ubah menunya supaya muat di dana. Sayur dan nasi jangan diubah. Tunjukkan apa saja yang kamu ganti dan hitungan totalnya.`,
    },
    {
      jenis: 'paragraf',
      teks: 'Setelah menu pas, lanjutkan ke pesan untuk grup keluarga. Baca sekali lagi sebelum dikirim, terutama hari, jam, dan alamat. Selesai.',
    },
    {
      jenis: 'catatan',
      teks: 'Hasil hitungan AI tetap perlu diulang. Penjumlahan yang terlihat rapi pun bisa salah.',
    },
    {
      jenis: 'paragraf',
      teks: 'Putaran periksa dan perbaiki ini yang membuat benang layang-layangmu tetap di tangan. Kalau kamu lewati, AI yang menentukan hasil akhirnya, padahal kamu yang menanggung akibatnya.',
    },
    { jenis: 'subjudul', teks: 'Kenapa tidak sekaligus saja' },
    {
      jenis: 'paragraf',
      teks: 'Bayangkan kamu minta menu, belanja, jadwal, dan undangan dalam satu perintah. Jawabannya panjang sekali. Kalau menunya ternyata keliru, daftar belanja dan jadwal yang dibuat dari menu itu ikut keliru. Kamu harus membaca semuanya lagi.',
    },
    {
      jenis: 'paragraf',
      teks: 'Dengan dipecah, kesalahan ketahuan saat masih kecil. Menu dicek dulu, baru daftar belanja dibuat dari menu yang sudah benar. Kamu juga lebih mungkin membaca dengan teliti karena bagiannya pendek.',
    },
    { jenis: 'subjudul', teks: 'Kapan boleh lompat' },
    {
      jenis: 'paragraf',
      teks: 'Tidak semua hal perlu empat langkah. Mengubah satu kalimat jadi lebih sopan cukup diminta langsung. Pakai alur lengkap kalau pekerjaannya punya beberapa bagian yang saling bergantung, atau kalau salahnya merepotkan: uang keluar, orang lain terlibat, atau pesan yang tidak bisa ditarik.',
    },
    {
      jenis: 'paragraf',
      teks: 'Tanda lain: kalau kamu sendiri belum bisa membayangkan hasil jadinya, mulai dari rencana. Membaca daftar langkah sering membantu kamu tahu apa yang sebenarnya kamu mau.',
    },
    { jenis: 'subjudul', teks: 'Kalau macet di tengah jalan' },
    {
      jenis: 'paragraf',
      teks: 'Kadang putaran periksa dan perbaiki tidak selesai-selesai. Menu diganti, harganya kelewat. Harga diturunkan, porsinya kurang. Biasanya itu tanda bahwa permintaanmu saling bertabrakan.',
    },
    {
      jenis: 'paragraf',
      teks: 'Berhenti sebentar, lalu tentukan mana yang paling penting. Misalnya dana tidak boleh lewat, sedangkan jumlah lauk boleh berkurang. Tulis urutan itu ke AI. Kalau semua syarat dianggap sama penting, ia akan menebak sendiri mana yang dikorbankan.',
    },
    {
      jenis: 'paragraf',
      teks: 'Kamu juga boleh mengerjakan sebagian dengan tangan. Mengganti satu kata di pesan undangan lebih cepat daripada meminta AI menulis ulang semuanya.',
    },
    {
      jenis: 'latihan',
      tugas: 'Pakai alur ini untuk satu urusanmu minggu ini, misalnya rencana bersih-bersih rumah atau jadwal belajar.',
      petunjuk: [
        'Minta rencananya saja dulu, lalu ubah minimal satu hal.',
        'Kerjakan satu bagian.',
        'Temukan minimal satu hal yang tidak cocok dengan keadaanmu.',
        'Minta perbaikan dengan menyebut bagian yang salah.',
      ],
      contoh: 'Urusan: jadwal bersih-bersih. AI menaruh semua pekerjaan berat di hari Sabtu. Setelah diperiksa, ternyata Sabtu pagi ada urusan lain. Perbaikannya: "Pindahkan cuci karpet ke Minggu, dan hari kerja maksimal 20 menit."',
    },
  ],
};

export default bab;
