import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'web-sederhana',
  nomor: 5,
  judul: 'Praktik membuat web sederhana',
  ringkas: 'Buat halaman undangan dan buka di browser, tanpa pernah ngoding sebelumnya.',
  menitBaca: 4,
  isi: [
    { jenis: 'paragraf', teks: 'Kamu akan membuat satu halaman undangan. AI yang menulis kodenya. Kamu menjelaskan maunya, menyimpan filenya, lalu memeriksa. Pakai laptop atau komputer supaya lebih mudah.' },
    { jenis: 'istilah', kata: 'Browser', arti: 'Aplikasi untuk membuka situs, seperti Chrome, Edge, Firefox, atau Safari.' },
    { jenis: 'istilah', kata: 'Kode HTML', arti: 'Tulisan yang dibaca browser untuk menampilkan halaman. Tidak perlu dihafal.' },
    { jenis: 'subjudul', teks: '1. Minta AI membuatnya' },
    { jenis: 'paragraf', teks: 'Catat dulu nama acara, waktu, tempat, dan bawaannya. Pakai data karangan untuk latihan pertama.' },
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
    { jenis: 'subjudul', teks: '2. Simpan jadi file' },
    { jenis: 'adegan', nama: 'web-sederhana-simpan' },
    { jenis: 'istilah', kata: 'Windows', arti: 'Tempel kodenya di Notepad, pilih Save As. Ketik nama index.html, ubah "Save as type" menjadi "All files", lalu simpan.' },
    { jenis: 'istilah', kata: 'Mac', arti: 'Di TextEdit, pilih Format lalu Make Plain Text. Tempel kodenya, simpan dengan nama index.html. Kalau ditanya, pilih memakai .html.' },
    { jenis: 'catatan', teks: 'Jebakan yang sering terjadi: file tersimpan sebagai index.html.txt, atau browser malah menampilkan tulisan kodenya. Kalau begitu, ulangi langkah simpan dan pastikan jenisnya teks biasa dengan akhiran .html.' },
    { jenis: 'subjudul', teks: '3. Buka dan periksa' },
    { jenis: 'adegan', nama: 'web-sederhana-lebar' },
    { jenis: 'paragraf', teks: 'Klik dua kali filenya. Cocokkan nama, hari, dan jam. Lalu sempitkan jendelanya, karena kebanyakan orang membuka undangan di ponsel.' },
    {
      jenis: 'prompt',
      judul: 'Minta perubahan',
      isi: `Halamannya sudah terbuka. Aku mau ubah: [sebutkan perubahannya, misalnya warna latar jadi krem dan judul lebih besar].
Bagian lain jangan diubah. Berikan lagi isi file index.html secara lengkap supaya aku tinggal mengganti semuanya.`,
    },
    {
      jenis: 'pilih',
      judul: 'Apa yang kamu lihat di layar?',
      gambar: 'web-sederhana-rusak',
      pilihan: [
        { nama: 'Tulisan kode', isi: 'Browserku menampilkan tulisan kode. Pandu aku menyimpannya lagi sebagai index.html.', akibat: 'Biasanya tersimpan sebagai .txt. Simpan ulang jadi .html.' },
        { nama: 'Kosong', isi: 'Halamannya kosong. Ini seluruh isi filenya: [tempel kode]. Cek apakah ada yang kepotong.', akibat: 'Bisa jadi kodenya kepotong. Salin ulang sampai akhir.' },
        { nama: 'Berantakan', isi: 'Judulnya menimpa daftar bawaan. Ini tangkapan layarnya. Perbaiki itu saja, bagian lain jangan diubah.', akibat: 'Tangkapan layar membantu AI melihat apa yang kamu lihat.' },
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Mengganti isi file',
      teks: [
        'Buka file dengan Notepad (klik kanan, lalu Open with) atau TextEdit. Hapus semua, tempel kode baru, simpan, lalu muat ulang browser.',
        'Kalau TextEdit menampilkan halaman jadinya, buka pengaturan TextEdit, bagian Open and Save, lalu centang pilihan untuk menampilkan file HTML sebagai kode.',
        'Sebelum perubahan besar, salin filenya dan beri nama "index-cadangan.html".',
      ],
    },
    { jenis: 'subjudul', teks: 'Mengintip kodenya' },
    {
      jenis: 'samar',
      judul: 'Ketuk tulisan di dalam kode',
      gambar: 'web-sederhana-kode',
      sisa: 'Tulisan di kode sama dengan tulisan di halaman. Coba ganti.',
      kalimat: [
        '<p>Minggu, ',
        { samar: 'jam 11.00', jelas: 'jam 10.00', akibat: 'Jarum jam di halaman ikut mundur.' },
        '</p> <p>Rumah nomor ',
        { samar: '7', jelas: '9', akibat: 'Nomor rumahnya ikut berganti.' },
        '</p> <p>Bawa ',
        { samar: 'tikar', jelas: 'payung', akibat: 'Daftar bawaannya ikut berganti.' },
        '</p>',
      ],
      lengkap: 'Berganti tanpa bertanya ke AI. Tanda < dan > jangan dihapus.',
    },
    { jenis: 'subjudul', teks: 'Kalau mau dibagikan' },
    { jenis: 'paragraf', teks: 'Sekarang halamannya baru ada di komputermu. Supaya bisa dibuka orang lain, file itu perlu ditaruh di hosting, tempat menyimpan halaman di internet. Siapa saja bisa melihatnya, jadi jangan cantumkan nomor telepon atau alamat orang tanpa izin.' },
    { jenis: 'paragraf', teks: 'Jangan menjalankan perintah yang tidak kamu pahami hanya karena AI menyuruh. Minta ia menjelaskan dulu akibatnya.' },
    {
      jenis: 'rincian',
      judul: 'Kenapa cukup satu file',
      teks: ['AI bisa menyarankan banyak file dan alat tambahan. Untuk undangan kamu tidak butuh itu. Balas: "Cukup satu file index.html yang bisa kubuka dengan klik dua kali. Jangan pakai alat tambahan."'],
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
