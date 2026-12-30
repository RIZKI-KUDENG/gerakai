import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'ai-itu-apa',
  nomor: 1,
  judul: 'AI itu apa',
  ringkas: 'Kenali beda chatbot, model, dan agent, dan kenapa jawaban yang terdengar yakin tetap perlu dicek.',
  menitBaca: 4,
  isi: [
    { jenis: 'paragraf', teks: 'AI di panduan ini adalah program yang membaca tulisanmu lalu menyusun balasan. Ia belajar dari banyak sekali contoh, lalu menebak kelanjutan yang paling masuk akal.' },
    { jenis: 'subjudul', teks: 'Tiga kata yang sering tertukar' },
    { jenis: 'adegan', nama: 'ai-itu-apa-dapur' },
    { jenis: 'istilah', kata: 'Model', arti: 'Yang mengolah permintaanmu dan menyusun jawabannya.' },
    { jenis: 'istilah', kata: 'Chatbot', arti: 'Aplikasi tempat kamu mengobrol dengan model.' },
    { jenis: 'istilah', kata: 'Agent', arti: 'AI yang diberi alat, sehingga bisa mengerjakan beberapa langkah sendiri.' },
    {
      jenis: 'rincian',
      judul: 'Chatbot atau agent?',
      teks: [
        'Batasnya makin kabur, karena banyak chatbot sekarang bisa mencari di internet atau mengolah file. Jadi tanyakan satu hal saja: apakah ia hanya menjawab, atau bisa mengubah sesuatu?',
      ],
    },
    { jenis: 'subjudul', teks: 'Makin boleh, makin perlu diawasi' },
    {
      jenis: 'geser',
      judul: 'Geser untuk menambah izinnya',
      gambar: 'ai-itu-apa-izin',
      kendali: 'Banyaknya izin untuk AI',
      ujung: ['Menjawab', 'Bertindak'],
      tahap: [
        { perintah: 'Masak apa untuk enam tamu besok?', akibat: 'Ia hanya menjawab. Kalau aneh, tinggal kamu abaikan.' },
        { perintah: 'Cari tiga resep di internet untuk enam tamu besok.', akibat: 'Ia membuka situs. Cek apakah resepnya memang ada di sana.' },
        { perintah: 'Cari tiga resep untuk enam tamu besok, lalu tulis daftar belanjanya di file.', akibat: 'Ia mengubah file. Buka dan baca dulu sebelum dipakai.' },
        { perintah: 'Cari tiga resep untuk enam tamu besok, tulis daftar belanjanya di file, lalu pesan bahannya.', akibat: 'Sekarang uang bisa keluar. Pesanan harus menunggu persetujuanmu.' },
      ],
    },
    { jenis: 'paragraf', teks: 'Untuk percobaan pertama, cukup yang paling kiri. Tanya, baca, lalu nilai sendiri.' },
    {
      jenis: 'rincian',
      judul: 'Yang bisa ia bantu',
      teks: [
        'Menulis draf surat, pesan, pengumuman, atau naskah. Menjelaskan hal rumit dengan bahasa yang lebih mudah.',
        'Merapikan catatan yang berantakan jadi daftar atau tabel. Memberi ide saat kamu bingung mau mulai dari mana.',
        'Membantu hal teknis, misalnya rumus tabel atau halaman web sederhana.',
      ],
    },
    { jenis: 'subjudul', teks: 'Ia bisa salah dengan nada yakin' },
    { jenis: 'adegan', nama: 'ai-itu-apa-peta' },
    { jenis: 'paragraf', teks: 'Jawaban yang salah ditulis serapi jawaban yang benar. Ia bisa mengarang judul buku, nama orang, atau angka. Kamu tidak bisa menilainya dari gaya bicaranya.' },
    { jenis: 'istilah', kata: 'Halusinasi', arti: 'Jawaban AI yang dikarang, tapi disampaikan seolah fakta.' },
    {
      jenis: 'samar',
      judul: 'Ketuk yang mau kamu cek ke warungnya',
      gambar: 'ai-itu-apa-cek',
      sisa: 'Semuanya terdengar yakin. Mana yang benar?',
      kalimat: [
        'Kata AI, warung soto itu buka ',
        { samar: 'jam 6 pagi', jelas: 'jam 8 pagi', akibat: 'Salah. Di pintunya tertulis jam 8 pagi.' },
        ', libur ',
        { samar: 'hari Senin', jelas: 'hari Senin', akibat: 'Yang ini benar. Nadanya sama saja dengan yang salah.' },
        ', dan letaknya di ',
        { samar: 'sebelah masjid', jelas: 'seberang pasar', akibat: 'Salah. Warungnya ada di seberang pasar.' },
        '.',
      ],
      lengkap: 'Dua dari tiga keliru. Kamu tahu karena mengecek sendiri.',
    },
    {
      jenis: 'rincian',
      judul: 'Kenapa ia bisa keliru',
      teks: [
        'AI tidak otomatis tahu kejadian terbaru, kecuali ia sedang mencari di internet.',
        'Ia juga tidak tahu isi kepalamu, keadaan rumahmu, atau aturan di tempat kerjamu kalau tidak kamu ceritakan.',
      ],
    },
    { jenis: 'subjudul', teks: 'Siapa yang memutuskan' },
    { jenis: 'paragraf', teks: 'Anggap AI seperti layang-layang: kamu yang pegang benangnya. Kalau sebuah pesan terkirim atas namamu, tanggung jawabnya tetap di kamu.' },
    { jenis: 'istilah', kata: 'Prompt', arti: 'Perintah atau pertanyaan yang kamu ketik ke AI.' },
    {
      jenis: 'prompt',
      judul: 'Minta AI jujur soal keyakinannya',
      isi: `Jelaskan [topik] untuk orang yang baru pertama kali mendengarnya. Pakai bahasa sehari-hari dan maksimal 200 kata.
Setelah itu, buat daftar terpisah berisi bagian yang kurang kamu yakini dan sebaiknya aku cek di sumber lain.`,
    },
    { jenis: 'catatan', teks: 'Daftar keraguan dari AI hanya petunjuk awal. Bagian yang tidak ia tandai pun masih bisa salah.' },
    { jenis: 'subjudul', teks: 'Mulai hari ini' },
    { jenis: 'paragraf', teks: 'Buka chatbot yang kamu punya dan ketik seperti bicara ke orang. Kalau terlalu rumit, balas "jelaskan lebih sederhana". Jangan dulu memasukkan data pribadi; daftarnya ada di bab terakhir.' },
    {
      jenis: 'rincian',
      judul: 'Salah paham yang sering muncul',
      teks: [
        '"AI pasti tahu." Ia bisa keliru pada hal kecil yang penting, seperti jam buka sebuah toko.',
        '"AI ingat semua ceritaku." Belum tentu. Obrolan baru sering mulai dari kosong. Sebagian aplikasi punya fitur ingatan, jadi cek pengaturannya.',
        '"AI mengerti perasaanku." Ia bisa menulis kalimat yang terdengar peduli. Itu tidak berarti ia mengalami apa yang kamu alami.',
        '"Kalau sudah pakai AI, aku tidak perlu paham apa-apa." Makin kamu paham urusanmu, makin gampang kamu menangkap jawaban yang ngawur.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Uji AI dengan topik yang kamu kuasai betul, lalu cari kesalahannya.',
      petunjuk: [
        'Pilih hal yang kamu tahu luar dalam: masakan andalan, kampung halaman, hobi, atau pekerjaanmu (tanpa data rahasia).',
        'Ajukan tiga pertanyaan, dari yang umum sampai yang sangat rinci.',
        'Tandai tiap jawaban: benar, salah, atau tidak bisa dipastikan.',
        'Perhatikan apakah nada jawabannya berbeda saat ia salah.',
      ],
      contoh: 'Topik: menanam cabai di pot. Pertanyaan umum dijawab dengan baik. Saat ditanya jadwal panen yang persis, AI memberi angka pasti, padahal waktunya tergantung jenis cabai dan cuaca. Kesimpulan: angka rinci perlu dicek.',
    },
  ],
};

export default bab;
