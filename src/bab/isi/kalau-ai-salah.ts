import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'kalau-ai-salah',
  nomor: 7,
  judul: 'Kalau AI salah',
  ringkas: 'Cara mengenali dan mengecek kesalahan, kapan mulai obrolan baru, dan data yang jangan ditempel.',
  menitBaca: 5,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'AI akan salah. Itu bagian biasa dari memakainya. Yang perlu kamu punya adalah kebiasaan menangkap kesalahannya sebelum berakibat.',
    },
    {
      jenis: 'cerita',
      teks: 'Dalam pengalaman penulis panduan ini, kegagalan kebanyakan datang dari dua hal: perintahnya kurang jelas, atau modelnya kurang pintar untuk tugas itu.',
    },
    { jenis: 'subjudul', teks: 'Tanda yang perlu dicurigai' },
    {
      jenis: 'daftar',
      butir: [
        'Angka, tanggal, atau kutipan yang sangat rinci tanpa sumber.',
        'Menu atau tombol yang disebut ternyata tidak ada.',
        'Hasil yang mengabaikan batasan yang sudah kamu tulis.',
        'Jawaban berubah total saat kamu cuma bertanya "yakin?".',
        'Ia bilang sudah mengerjakan atau mengecek sesuatu, tapi tidak ada buktinya.',
      ],
    },
    { jenis: 'subjudul', teks: 'Cara mengecek' },
    {
      jenis: 'paragraf',
      teks: 'Sesuaikan dengan risikonya. Ide nama kucing tidak perlu diverifikasi. Urusan kesehatan, hukum, dan uang perlu dicek ke sumber resmi atau orang yang ahli. Minta AI menyertakan sumber kalau ia bisa mencari di internet, lalu buka sumbernya. Tautan bisa dikarang, dan halaman aslinya bisa berkata lain.',
    },
    {
      jenis: 'prompt',
      judul: 'Minta AI memeriksa hasilnya sendiri',
      isi: `Periksa lagi jawabanmu di atas seolah dibuat orang lain.
Cocokkan dengan permintaan awalku, poin demi poin. Sebutkan mana yang belum terpenuhi, mana yang kamu karang atau kamu asumsikan, dan mana yang harus aku cek sendiri.`,
    },
    {
      jenis: 'catatan',
      teks: 'Pemeriksaan oleh AI bisa menangkap sebagian kesalahan, tapi tidak semua. Keputusan akhirnya tetap di kamu.',
    },
    { jenis: 'subjudul', teks: 'Perbaiki perintahnya' },
    {
      jenis: 'langkah',
      butir: [
        { judul: 'Tunjuk salahnya', teks: 'Sebutkan bagian yang keliru dan apa yang seharusnya.' },
        { judul: 'Lengkapi konteks', teks: 'Tanya dirimu: keterangan apa yang belum aku kasih?' },
        { judul: 'Kecilkan tugasnya', teks: 'Minta satu bagian saja. Kesalahan jadi lebih mudah terlihat.' },
        { judul: 'Ganti model', teks: 'Kalau perintah sudah jelas tapi tetap meleset, coba model yang lebih pintar kalau tersedia.' },
      ],
    },
    { jenis: 'subjudul', teks: 'Contoh menangkap kesalahan' },
    {
      jenis: 'paragraf',
      teks: 'Kamu minta AI merapikan daftar iuran warga karangan. Tabelnya rapi, dan totalnya tertulis Rp450.000. Kamu hitung ulang: ada sembilan orang, masing-masing Rp40.000, jadi Rp360.000.',
    },
    {
      jenis: 'paragraf',
      teks: 'Balasan "kok salah sih" tidak banyak membantu. Lebih baik tulis: "Totalnya seharusnya Rp360.000 untuk sembilan orang. Cek apakah ada nama yang terhitung dua kali, lalu tampilkan hitungannya per baris." Dengan hitungan per baris, kamu bisa melihat di mana melesetnya.',
    },
    {
      jenis: 'paragraf',
      teks: 'AI mungkin langsung minta maaf dan setuju denganmu. Persetujuan itu belum membuktikan apa-apa, karena ia juga bisa setuju saat kamu yang keliru. Yang jadi patokan tetap hitunganmu sendiri atau sumber aslinya.',
    },
    { jenis: 'subjudul', teks: 'Kalau sudah telanjur' },
    {
      jenis: 'paragraf',
      teks: 'Misalnya pesan berisi jam yang salah sudah terkirim ke grup. Kirim ralat segera dengan jelas: sebut yang salah dan yang benar. Tidak perlu menjelaskan panjang soal AI.',
    },
    {
      jenis: 'paragraf',
      teks: 'Setelah itu, cari di mana seharusnya kesalahan itu tertangkap. Apakah jamnya tidak ada di perintahmu sehingga ia mengarang? Atau ada, tapi kamu tidak membaca ulang? Ubah satu kebiasaan saja, misalnya selalu mencocokkan hari dan jam sebelum menekan kirim.',
    },
    { jenis: 'subjudul', teks: 'Kapan mulai obrolan baru' },
    {
      jenis: 'paragraf',
      teks: 'Semua isi obrolan ikut memengaruhi jawaban berikutnya, termasuk kesalahan dan arah yang sudah kamu tolak. Di obrolan yang sangat panjang, AI juga bisa melupakan atau mencampur permintaan lama. Mulai baru kalau kamu sudah mengoreksi hal yang sama dua atau tiga kali, atau topiknya sudah ganti.',
    },
    {
      jenis: 'prompt',
      judul: 'Bekal untuk pindah obrolan',
      isi: `Obrolan ini mau aku akhiri. Tulis ringkasan untuk ditempel di obrolan baru: tujuanku, keputusan yang sudah diambil, batasan yang harus dipatuhi, hasil terakhir yang benar, dan masalah yang belum selesai. Jangan masukkan ide yang sudah aku tolak, kecuali sebagai larangan singkat.`,
    },
    {
      jenis: 'paragraf',
      teks: 'Baca ringkasannya sebelum dipakai. Kalau layang-layangnya sudah kusut, menggulung benang dan menerbangkannya lagi sering lebih cepat.',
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
      jenis: 'paragraf',
      teks: 'Kalau bahanmu berisi hal seperti itu, ganti dulu dengan tanda, misalnya [NAMA] atau [NOMOR]. Cek juga tangkapan layar, karena data sering ikut terfoto. Kalau kata sandi telanjur terkirim, segera ganti.',
    },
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
