import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'web-sederhana',
  nomor: 5,
  judul: 'Praktik membuat web sederhana',
  ringkas: 'Buat halaman undangan dan buka di browser, tanpa pernah ngoding sebelumnya.',
  menitBaca: 5,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Kamu akan membuat satu halaman undangan acara. Isinya judul, waktu, tempat, dan daftar bawaan. AI yang menulis kodenya. Tugasmu menjelaskan maunya, menyimpan file, lalu memeriksa hasilnya. Siapkan laptop atau komputer, karena lebih mudah daripada ponsel.',
    },
    {
      jenis: 'istilah',
      kata: 'Browser',
      arti: 'Aplikasi untuk membuka situs, seperti Chrome, Edge, Firefox, atau Safari.',
    },
    {
      jenis: 'istilah',
      kata: 'Kode HTML',
      arti: 'Tulisan khusus yang dibaca browser untuk menampilkan halaman. Kamu tidak perlu menghafalnya.',
    },
    { jenis: 'subjudul', teks: '1. Tulis idemu' },
    {
      jenis: 'paragraf',
      teks: 'Catat dulu isinya di kertas atau aplikasi catatan: nama acara, hari dan jam, tempat, dan apa yang perlu dibawa. Pakai data karangan untuk latihan pertama.',
    },
    { jenis: 'subjudul', teks: '2. Minta AI membuatnya' },
    {
      jenis: 'prompt',
      judul: 'Buat halaman undangan',
      isi: `Aku belum pernah ngoding. Buatkan satu halaman web undangan dalam satu file bernama index.html.
Isinya:
Judul: Makan Bersama Warga Gang Mawar
Waktu: Minggu, jam 11.00
Tempat: Halaman rumah nomor 7
Daftar bawaan: piring, gelas, tikar
Syarat: semua tampilan ada di dalam file itu, tanpa gambar atau alat dari luar. Huruf mudah dibaca di layar ponsel. Berikan kode lengkapnya, lalu jelaskan cara menyimpannya.`,
    },
    { jenis: 'subjudul', teks: '3. Simpan jadi file' },
    {
      jenis: 'paragraf',
      teks: 'Buat folder baru bernama "undangan". Salin seluruh kode dari jawaban AI. Biasanya ada tombol salin di pojok kotak kode. Lalu ikuti sesuai komputermu.',
    },
    {
      jenis: 'langkah',
      butir: [
        {
          judul: 'Windows',
          teks: 'Buka Notepad, tempel kodenya, pilih Save As. Pilih folder "undangan", ketik nama index.html, ubah "Save as type" menjadi "All files", lalu simpan.',
        },
        {
          judul: 'Mac',
          teks: 'Buka TextEdit dan buat dokumen baru. Pilih menu Format, lalu Make Plain Text. Tempel kodenya, simpan di folder "undangan" dengan nama index.html. Kalau ditanya soal akhiran, pilih memakai .html.',
        },
      ],
    },
    {
      jenis: 'catatan',
      teks: 'Jebakan yang sering terjadi: file tersimpan sebagai index.html.txt, atau browser malah menampilkan tulisan kodenya. Kalau begitu, ulangi langkah simpan dan pastikan jenisnya teks biasa dengan akhiran .html.',
    },
    { jenis: 'subjudul', teks: '4. Buka di browser' },
    {
      jenis: 'paragraf',
      teks: 'Klik dua kali file index.html. Browser akan terbuka dan menampilkan undanganmu. Selamat, itu halaman web buatanmu. Saat ini halamannya baru ada di komputermu, jadi orang lain belum bisa membukanya lewat internet.',
    },
    { jenis: 'subjudul', teks: '5. Periksa dan perbaiki' },
    {
      jenis: 'daftar',
      butir: [
        'Apakah semua tulisan, hari, dan jamnya benar?',
        'Kecilkan lebar jendela browser. Apakah masih enak dibaca?',
        'Apakah warnanya membuat tulisan susah dilihat?',
      ],
    },
    {
      jenis: 'prompt',
      judul: 'Minta perubahan',
      isi: `Halamannya sudah terbuka. Aku mau ubah: [sebutkan perubahannya, misalnya warna latar jadi krem dan judul lebih besar].
Bagian lain jangan diubah. Berikan lagi isi file index.html secara lengkap supaya aku tinggal mengganti semuanya.`,
    },
    {
      jenis: 'paragraf',
      teks: 'Untuk mengganti isinya, buka file itu dengan Notepad (klik kanan, lalu Open with) atau TextEdit. Hapus semua, tempel kode baru, simpan, lalu muat ulang halaman di browser. Di Mac, kalau TextEdit menampilkan halaman jadinya, padahal kamu mau melihat kodenya, buka pengaturan TextEdit, bagian Open and Save, lalu centang pilihan untuk menampilkan file HTML sebagai kode.',
    },
    {
      jenis: 'paragraf',
      teks: 'Kalau tampilannya berantakan atau kosong, jelaskan apa yang kamu lihat. Tangkapan layar sangat membantu. Simpan salinan versi yang sudah bagus sebelum mencoba perubahan besar.',
    },
    { jenis: 'subjudul', teks: 'Kalau mau dibagikan' },
    {
      jenis: 'paragraf',
      teks: 'Supaya punya alamat yang bisa dibuka orang lain, file itu perlu ditaruh di layanan hosting, yaitu tempat menyimpan halaman web di internet. Minta AI menjelaskan pilihannya untuk pemula. Cek syarat layanannya sendiri. Halaman di internet bisa dilihat siapa saja, jadi jangan cantumkan nomor telepon atau alamat lengkap tanpa persetujuan pemiliknya.',
    },
    { jenis: 'subjudul', teks: 'Sedikit mengintip kodenya' },
    {
      jenis: 'paragraf',
      teks: 'Kamu boleh tidak membaca kodenya sama sekali. Tapi ada satu trik yang berguna: tulisan yang tampil di halaman juga ada di dalam file. Buka filenya, cari tulisan "jam 11.00", ganti jadi "jam 10.00", simpan, lalu muat ulang browser. Untuk perubahan kecil seperti ini kamu tidak perlu bertanya ke AI.',
    },
    {
      jenis: 'paragraf',
      teks: 'Jangan hapus tanda kurung sudut di sekitar tulisan, yaitu tanda < dan >. Kalau tampilannya jadi aneh, tekan batalkan (Undo), simpan lagi, lalu muat ulang.',
    },
    {
      jenis: 'paragraf',
      teks: 'Kalau penasaran, pilih beberapa baris kode dan tanya AI: "Bagian ini mengatur apa? Jelaskan untuk pemula." Pelan-pelan kamu akan mengenali mana yang mengatur warna dan mana yang berisi tulisan.',
    },
    { jenis: 'subjudul', teks: 'Kenapa mulai dari satu file' },
    {
      jenis: 'paragraf',
      teks: 'AI bisa saja menyarankan banyak file, alat tambahan, dan perintah yang harus diketik di layar hitam. Untuk undangan kamu tidak butuh itu. Kalau jawabannya mulai rumit, balas: "Cukup satu file index.html yang bisa kubuka dengan klik dua kali. Jangan pakai alat tambahan."',
    },
    {
      jenis: 'paragraf',
      teks: 'Satu file juga gampang dicadangkan. Sebelum meminta perubahan, salin filenya dan beri nama "index-cadangan.html". Kalau hasil baru rusak, kamu masih punya yang lama.',
    },
    {
      jenis: 'paragraf',
      teks: 'Jangan menjalankan perintah apa pun yang tidak kamu pahami hanya karena AI menyuruh. Minta ia menjelaskan dulu apa akibatnya.',
    },
    {
      jenis: 'latihan',
      tugas: 'Ubah undangan tadi menjadi halaman tentang dirimu, usahamu, atau hobimu.',
      petunjuk: [
        'Tulis isinya lebih dulu, jangan sertakan data pribadi yang sensitif.',
        'Minta AI membuatnya dalam satu file index.html.',
        'Buka di browser.',
        'Minta dua perubahan, satu per satu.',
      ],
      contoh: 'Halaman "Kue Buatan Rumah": judul, daftar tiga jenis kue, hari pemesanan. Perubahan pertama: warna latar. Perubahan kedua: daftar kue dibuat berbentuk kartu.',
    },
  ],
};

export default bab;
