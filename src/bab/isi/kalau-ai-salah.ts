import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'kalau-ai-salah',
  nomor: 7,
  judul: 'Kalau AI salah',
  ringkas: 'Cara mengenali dan mengecek kesalahan, kapan mulai obrolan baru, dan data yang jangan ditempel.',
  menitBaca: 4,
  isi: [
    { jenis: 'paragraf', teks: 'AI akan salah. Itu bagian biasa dari memakainya. Yang perlu kamu punya adalah kebiasaan menangkapnya sebelum berakibat.' },
    { jenis: 'cerita', teks: 'Dalam pengalaman penulis panduan ini, kegagalan kebanyakan datang dari dua hal: perintahnya kurang jelas, atau modelnya kurang pintar untuk tugas itu.' },
    { jenis: 'subjudul', teks: 'Hitung ulang sendiri' },
    { jenis: 'adegan', nama: 'kalau-ai-salah-iuran' },
    { jenis: 'paragraf', teks: 'Lima warga, masing-masing Rp20.000, tapi AI menulis total Rp120.000. Tunjuk salahnya: "Seharusnya Rp100.000. Cek apakah ada nama yang terhitung dua kali."' },
    {
      jenis: 'daftar',
      butir: [
        'Curigai angka, tanggal, atau kutipan yang sangat rinci tanpa sumber.',
        'Curigai menu atau tombol yang ternyata tidak ada.',
        'Curigai ucapan "sudah kucek" tanpa bukti.',
      ],
    },
    { jenis: 'paragraf', teks: 'Sesuaikan dengan risikonya. Ide nama kucing tidak perlu diverifikasi. Urusan kesehatan, hukum, dan uang perlu dicek ke sumber resmi atau orang yang ahli.' },
    {
      jenis: 'prompt',
      judul: 'Minta AI memeriksa hasilnya sendiri',
      isi: `Periksa lagi jawabanmu di atas seolah dibuat orang lain.
Cocokkan dengan permintaan awalku, poin demi poin. Sebutkan mana yang belum terpenuhi, mana yang kamu karang atau kamu asumsikan, dan mana yang harus aku cek sendiri.`,
    },
    { jenis: 'catatan', teks: 'Pemeriksaan oleh AI bisa menangkap sebagian kesalahan, tapi tidak semua. Keputusan akhirnya tetap di kamu.' },
    {
      jenis: 'rincian',
      judul: 'Kalau ia langsung minta maaf',
      teks: [
        'Persetujuan AI belum membuktikan apa-apa, karena ia juga bisa setuju saat kamu yang keliru. Patokannya tetap hitunganmu sendiri atau sumber aslinya.',
        'Curigai juga jawaban yang berubah total saat kamu cuma bertanya "yakin?", dan hasil yang mengabaikan batasanmu. Tautan pun bisa dikarang, jadi buka sumbernya.',
      ],
    },
    { jenis: 'subjudul', teks: 'Kalau tetap meleset' },
    {
      jenis: 'langkah',
      butir: [
        { judul: 'Lengkapi konteks', teks: 'Keterangan apa yang belum kamu kasih?' },
        { judul: 'Kecilkan tugasnya', teks: 'Minta satu bagian saja.' },
        { judul: 'Ganti model', teks: 'Coba yang lebih pintar kalau tersedia.' },
      ],
    },
    { jenis: 'subjudul', teks: 'Kalau sudah telanjur terkirim' },
    { jenis: 'adegan', nama: 'kalau-ai-salah-ralat' },
    { jenis: 'paragraf', teks: 'Kirim ralat segera: sebut yang salah dan yang benar. Tidak perlu menjelaskan panjang soal AI. Setelah itu, biasakan mencocokkan hari dan jam sebelum menekan kirim.' },
    { jenis: 'subjudul', teks: 'Pindah ke obrolan baru' },
    { jenis: 'paragraf', teks: 'Kesalahan lama ikut memengaruhi jawaban berikutnya. Kalau kamu sudah mengoreksi hal yang sama dua atau tiga kali, benang layang-layangnya sudah kusut. Pindah saja.' },
    {
      jenis: 'racik',
      judul: 'Kemasi yang perlu dibawa',
      gambar: 'kalau-ai-salah-pindah',
      sisa: 'Kardusnya belum penuh. Bawa yang berguna, tinggalkan yang kusut.',
      awal: 'Lanjutkan undangan arisan.',
      bahan: [
        { nama: 'Tujuan', isi: 'Supaya warga datang tepat waktu.', akibat: 'Obrolan baru tahu mau ke mana.' },
        { nama: 'Keputusan', isi: 'Sudah pasti: Minggu, jam 4 sore.', akibat: 'Yang sudah diputuskan tidak dibahas ulang.' },
        { nama: 'Batasan', isi: 'Jangan pakai pantun.', akibat: 'Ide yang sudah ditolak tidak muncul lagi.' },
        { nama: 'Hasil', isi: 'Ini versi terakhir yang benar: [tempel].', akibat: 'Ia melanjutkan, tidak mulai dari nol.' },
      ],
      lengkap: 'Siap pindah. Baca lagi isinya sebelum ditempel di obrolan baru.',
    },
    {
      jenis: 'prompt',
      judul: 'Bekal untuk pindah obrolan',
      isi: `Obrolan ini mau aku akhiri. Tulis ringkasan untuk ditempel di obrolan baru: tujuanku, keputusan yang sudah diambil, batasan yang harus dipatuhi, hasil terakhir yang benar, dan masalah yang belum selesai. Jangan masukkan ide yang sudah aku tolak, kecuali sebagai larangan singkat.`,
    },
    { jenis: 'subjudul', teks: 'Jangan tempel ini' },
    {
      jenis: 'daftar',
      butir: [
        'Kata sandi, PIN, dan kode OTP (kode sekali pakai yang dikirim ke ponselmu).',
        'Nomor KTP, kartu keluarga, rekening, atau kartu pembayaran.',
        'Data kesehatan, termasuk milik keluargamu.',
        'Data pribadi orang lain, seperti daftar nama beserta nomor telepon.',
        'Dokumen rahasia dari tempat kerja, kecuali aturannya jelas membolehkan.',
      ],
    },
    {
      jenis: 'samar',
      judul: 'Ketuk untuk menutup datanya',
      gambar: 'kalau-ai-salah-lakban',
      sisa: 'Tiga data ini ikut terkirim kalau kamu menempelnya sekarang.',
      kalimat: [
        'Buatkan surat izin sekolah untuk ',
        { samar: 'anak Bu Anu', jelas: '[NAMA]', akibat: 'Namanya tertutup. Suratnya tetap bisa dibuat.' },
        ', nomor induk ',
        { samar: '00-1234', jelas: '[NOMOR]', akibat: 'Nomornya kamu isi sendiri nanti.' },
        ', karena ',
        { samar: 'sakit cacar', jelas: '[ALASAN]', akibat: 'Data kesehatan tidak ikut keluar.' },
        '.',
      ],
      lengkap: 'AI menulis suratnya, kamu yang mengisi datanya.',
    },
    { jenis: 'paragraf', teks: 'Cek juga tangkapan layar, karena data sering ikut terfoto. Kalau kata sandi telanjur terkirim, segera ganti.' },
    {
      jenis: 'latihan',
      tugas: 'Latih matamu. Minta AI menulis sesuatu dengan beberapa syarat, lalu periksa satu per satu.',
      petunjuk: [
        'Beri empat syarat yang mudah dicek, misalnya jumlah kalimat atau kata yang dilarang.',
        'Centang tiap syarat yang terpenuhi.',
        'Untuk yang gagal, tulis koreksi yang menunjuk bagiannya.',
        'Cek ulang hasil perbaikannya, termasuk syarat yang tadi sudah lolos.',
      ],
      contoh: 'Perintah: ucapan selamat ulang tahun, empat kalimat, sebut nama panggilan "Dede", tanpa kata "semoga", tanpa emoji. Hasil pertama berisi lima kalimat. Koreksi: "Jadikan empat kalimat. Syarat lain tetap."',
    },
  ],
};

export default bab;
