import type { Bab } from '../tipe';

const bab: Bab = {
  slug: 'cara-menyuruh-ai',
  nomor: 2,
  judul: 'Cara menyuruh AI',
  ringkas: 'Menulis perintah yang jelas supaya hasilnya tidak meleset.',
  menitBaca: 6,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Ini contoh halaman untuk menguji semua jenis blok isi. Naskah asli bab ini akan ditulis terpisah dan menggantikan file ini.',
    },
    {
      jenis: 'cerita',
      teks: 'Bayangkan kamu menitip kopi ke teman yang baru pertama kali datang ke warung langgananmu. Kalau kamu hanya bilang belikan kopi, ia bisa pulang membawa kopi susu dingin dengan gula berlebih padahal kamu mau kopi hitam hangat tanpa gula.',
    },
    {
      jenis: 'paragraf',
      teks: 'AI bekerja dengan cara yang mirip. Ia cepat merangkai jawaban, tetapi ia tidak bisa membaca maksud yang tidak kamu tulis.',
    },
    {
      jenis: 'istilah',
      kata: 'Prompt',
      arti: 'Perintah atau pesan yang kamu kirim ke AI agar ia tahu apa yang harus dikerjakan.',
    },
    {
      jenis: 'subjudul',
      teks: 'Empat bagian perintah yang jelas',
    },
    {
      jenis: 'langkah',
      butir: [
        {
          judul: 'Sebutkan tujuannya',
          teks: 'Mulai dari hasil akhir yang kamu butuhkan, misalnya ringkasan rapat, draf pesan, atau daftar ide.',
        },
        {
          judul: 'Berikan konteks singkat',
          teks: 'Ceritakan siapa yang akan membaca hasilnya dan untuk keperluan apa.',
        },
        {
          judul: 'Tentukan batasan',
          teks: 'Sebutkan panjang tulisan, gaya bahasa, atau hal yang tidak boleh masuk.',
        },
        {
          judul: 'Minta bentuk hasil',
          teks: 'Jelaskan apakah kamu mau paragraf pendek, poin-poin, atau tabel sederhana.',
        },
      ],
    },
    {
      jenis: 'subjudul',
      teks: 'Bandingkan perintah kabur dan jelas',
    },
    {
      jenis: 'banding',
      kabur: 'Tolong tulis pesan buat pelanggan tentang jadwal libur.',
      jelas:
        'Tulis pesan WhatsApp singkat untuk pelanggan toko roti. Beri tahu bahwa toko tutup pada tanggal 1 dan 2 Januari, lalu buka lagi tanggal 3 Januari jam 07.00. Nada hangat, maksimal empat kalimat, tanpa emoji berlebihan.',
      alasan: [
        'Saluran pesannya jelas (WhatsApp), sehingga panjang dan gaya langsung pas.',
        'Tanggal tutup dan jam buka disebut lengkap, sehingga AI tidak mengarang angka.',
        'Batas panjang dan nada membuat hasilnya siap dikirim tanpa banyak suntingan.',
      ],
    },
    {
      jenis: 'subjudul',
      teks: 'Contoh perintah yang siap disalin',
    },
    {
      jenis: 'prompt',
      judul: 'Merapikan catatan rapat',
      isi: 'Ringkas catatan rapat berikut menjadi tiga bagian:\n1. Keputusan utama\n2. Tugas yang perlu dikerjakan beserta penanggung jawabnya\n3. Pertanyaan yang belum terjawab\n\nGunakan bahasa Indonesia yang santai tetapi rapi. Jangan menambah fakta yang tidak ada di catatan.',
    },
    {
      jenis: 'daftar',
      butir: [
        'Kamu boleh menyuruh ulang kalau hasil pertama belum pas.',
        'Pecah tugas besar menjadi dua atau tiga permintaan kecil.',
        'Selalu baca ulang nama, tanggal, dan angka sebelum dipakai.',
      ],
    },
    {
      jenis: 'catatan',
      teks: 'Perintah yang baik tidak harus panjang. Yang penting, tidak menyisakan tebakan penting untuk AI.',
    },
    {
      jenis: 'subjudul',
      teks: 'Latihan singkat',
    },
    {
      jenis: 'latihan',
      tugas:
        'Ubah perintah ini menjadi perintah yang jelas: "Buat ide konten buat jualan kopi."',
      petunjuk: [
        'Tentukan siapa calon pembelinya.',
        'Pilih satu media, misalnya Instagram atau status WhatsApp.',
        'Sebutkan berapa banyak ide yang kamu minta dan bentuknya.',
      ],
      contoh:
        'Beri saya lima ide unggahan Instagram untuk kedai kopi kecil di dekat kampus. Pembelinya mahasiswa yang suka harga terjangkau dan tempat tenang untuk belajar. Untuk tiap ide, tulis judul singkat dan satu kalimat isi unggahannya.',
    },
  ],
};

export default bab;
