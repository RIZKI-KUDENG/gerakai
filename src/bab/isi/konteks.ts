import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'konteks',
  nomor: 10,
  judul: 'Konteks',
  ringkas: 'Apa saja yang dibaca AI sebelum menjawab, dan kenapa ia bisa lupa.',
  menitBaca: 4,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Kamu bilang "jangan pedas" di awal obrolan. Dua puluh pesan kemudian, AI menyarankan sambal. Pesanmu masih ada di layar, tapi belum tentu masih ikut dibaca.',
    },
    { jenis: 'subjudul', teks: 'Dibaca ulang setiap kali' },
    {
      jenis: 'racik',
      judul: 'Buka jendelanya, lihat apa yang ikut terbaca',
      gambar: 'konteks-bacaan',
      awal: 'Pesanmu: "Lauknya apa?"',
      sisa: 'Cuma dua kata yang terbaca. Lauk untuk acara apa?',
      bahan: [
        {
          nama: 'Obrolan tadi',
          isi: 'Obrolan tadi: syukuran hari Minggu, 20 orang, jangan pedas.',
          akibat: 'Lauknya cukup untuk 20 orang, dan tidak pedas.',
        },
        {
          nama: 'File',
          isi: 'File: daftar harga dari pasar.',
          akibat: 'Harganya dari daftarmu, tidak perlu ditebak.',
        },
        {
          nama: 'Instruksi aplikasi',
          isi: 'Instruksi aplikasi: jawab singkat, pakai bahasa pengguna.',
          akibat: 'Ditulis pembuat aplikasi. Biasanya tidak tampil di layarmu.',
        },
      ],
      lengkap: 'Semua terbaca, jadi jawabannya nyambung. Tetap cek harganya.',
    },
    {
      jenis: 'istilah',
      kata: 'Konteks',
      arti: 'Semua yang dibaca AI sebelum menjawab: pesanmu, obrolan sebelumnya, file, dan instruksi dari aplikasinya.',
    },
    {
      jenis: 'paragraf',
      teks: 'Setiap kali kamu mengirim pesan, obrolan sebelumnya ikut dikirim dan dibaca lagi. Karena itu AI bisa menyambung. Karena itu juga, obrolan panjang lebih cepat menghabiskan jatah.',
    },
    { jenis: 'subjudul', teks: 'Masih ada, tapi terlewat' },
    { jenis: 'adegan', nama: 'konteks-ramai' },
    {
      jenis: 'paragraf',
      teks: 'Makin banyak yang harus dibaca, makin mudah satu hal terlewat. Ini bisa terjadi walaupun batasnya masih jauh. Kirim bahan yang dipakai saja, dan ulangi syarat penting di pesan terbarumu.',
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Pada 2025, peneliti di Chroma menguji 18 model. Semakin panjang teksnya, semakin tidak stabil hasilnya, termasuk untuk tugas yang sederhana.',
        'Penelitian lain terbit pada 2024. Di teks panjang, keterangan di bagian tengah lebih sering terlewat daripada di awal atau akhir.',
        'Model yang kamu pakai sekarang mungkin lebih kuat dari yang diuji waktu itu. Jumlah sandal di gambar hanya contoh, bukan ukuran.',
      ],
    },
    {
      jenis: 'prompt',
      judul: 'Cek apa yang masih ia pegang',
      isi: `Sebelum lanjut, tulis semua syarat yang pernah aku sebut di obrolan ini, satu baris per syarat. Salin kata-kataku. Kalau ada yang tidak kamu temukan, bilang saja. Jangan ditebak.`,
    },
    { jenis: 'subjudul', teks: 'Batas satu obrolan' },
    {
      jenis: 'pilih',
      judul: 'Kalau jendelanya penuh, syaratmu ke mana?',
      gambar: 'konteks-penuh',
      pilihan: [
        {
          nama: 'Belum penuh',
          isi: 'Jangan pedas. | Untuk 20 orang. | Lauknya apa?',
          akibat: 'Semuanya masih terbaca, termasuk syarat pertamamu.',
        },
        {
          nama: 'Diringkas',
          isi: 'Ringkasan: syukuran, 20 orang, hari Minggu. | Lauknya apa?',
          akibat: 'Syaratmu bisa ikut ke ringkasan, bisa juga hilang.',
        },
        {
          nama: 'Dilepas',
          isi: 'Hari Minggu. | Untuk 20 orang. | Ayamnya dua ekor. | Lauknya apa?',
          akibat: 'Yang terlama bisa tidak dibaca lagi, walau masih ada di ponselmu.',
        },
        {
          nama: 'Ditutup',
          isi: 'Obrolan ini sudah penuh. Mulai obrolan baru.',
          akibat: 'Pesan barumu tidak bisa masuk. Lanjutkan di obrolan baru.',
        },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Jendela konteks',
      arti: 'Batas banyaknya teks yang bisa dibaca AI untuk satu jawaban, dihitung dalam token. Jawabannya sendiri ikut memakai tempat.',
    },
    {
      jenis: 'rincian',
      judul: 'Terlewat atau sudah penuh?',
      teks: [
        'Terlewat: syaratnya masih ikut dibaca. Ingatkan sekali, lalu lihat apakah jawabannya membaik.',
        'Sudah penuh: tergantung aplikasinya, obrolan lama diringkas, dilepas, atau ditutup. Tandanya tidak selalu ada.',
        'Dari luar, keduanya bisa terlihat sama. Kalau ragu, tulis ulang syaratnya.',
        'Ukuran jendela tergantung model dan paketmu, dan sering berubah. Cari "context window" di halaman bantuan aplikasimu.',
      ],
    },
    { jenis: 'subjudul', teks: 'Mulai lagi, bawa yang perlu' },
    { jenis: 'adegan', nama: 'konteks-pindah' },
    {
      jenis: 'paragraf',
      teks: 'Ganti urusan, ganti obrolan. Kalau urusannya sama tapi obrolannya sudah panjang, bawa ringkasannya saja. Cara meminta ringkasan ada di bab 7, Kalau AI salah.',
    },
    {
      jenis: 'prompt',
      judul: 'Pesan pertama di obrolan baru',
      isi: `Aku melanjutkan [urusannya] dari obrolan lain.
Sudah diputuskan: [keputusan].
Syarat yang harus dipatuhi: [syarat].
Hasil terakhir: [tempel bagian yang dipakai saja].
Sekarang bantu aku [satu hal]. Kalau ada yang kurang jelas, tanya dulu.`,
    },
    {
      jenis: 'catatan',
      teks: 'Ringkasan bisa melewatkan hal penting. Cocokkan dengan obrolan lama dulu, dan jangan hapus obrolan itu sebelum urusannya selesai.',
    },
    {
      jenis: 'rincian',
      judul: 'Kalau aplikasimu punya memori',
      teks: [
        'Sebagian aplikasi bisa membawa catatan tentangmu ke obrolan baru. Isinya belum tentu memuat syarat untuk urusan ini, jadi tetap tulis sendiri. Memori punya bab sendiri nanti.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Buka satu obrolan panjangmu, lalu uji apakah AI masih memegang syarat pertamamu.',
      petunjuk: [
        'Catat dulu tiga syarat yang pernah kamu tulis di sana.',
        'Kirim perintah "Cek apa yang masih ia pegang" dari bab ini.',
        'Cocokkan jawabannya dengan catatanmu.',
        'Kalau ada yang hilang, mulai obrolan baru dengan pesan pertama yang lengkap.',
      ],
      contoh:
        'Obrolan: rencana syukuran. Catatanku: jangan pedas, 20 orang, selesai sebelum magrib. AI menyebut dua, dan "selesai sebelum magrib" tidak ada. Di obrolan baru, ketiganya kutulis di pesan pertama. Jadwalnya sekarang selesai jam lima.',
    },
  ],
};

export default bab;
