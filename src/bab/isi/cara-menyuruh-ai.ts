import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'cara-menyuruh-ai',
  nomor: 2,
  judul: 'Cara menyuruh AI',
  ringkas: 'Tulis perintah yang berisi tujuan, konteks, batasan, dan bentuk hasil supaya jawabannya tidak meleset.',
  menitBaca: 5,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'AI tidak bisa membaca pikiran. Ia hanya punya apa yang kamu tulis, ditambah apa yang ia pelajari sebelumnya. Kalau perintahmu pendek dan samar, ia akan mengisi sendiri bagian yang kosong. Tebakannya sering tidak sama dengan maumu.',
    },
    {
      jenis: 'paragraf',
      teks: 'Coba bayangkan kamu minta tolong teman yang pintar tapi baru kenal kamu kemarin. Kamu tidak akan cuma bilang "buatkan undangan". Kamu akan cerita acaranya apa, siapa yang diundang, dan mau seformal apa. Perlakukan AI seperti teman itu.',
    },
    { jenis: 'subjudul', teks: 'Empat bahan perintah' },
    {
      jenis: 'langkah',
      butir: [
        {
          judul: 'Tujuan',
          teks: 'Apa yang mau kamu capai? Tulis juga untuk apa hasilnya dipakai. "Supaya tetangga datang kerja bakti" lebih berguna daripada "buat pengumuman".',
        },
        {
          judul: 'Konteks',
          teks: 'Keterangan yang perlu ia tahu: siapa pembacanya, apa yang sudah terjadi, bahan yang sudah kamu punya. Tempel saja catatan mentahmu kalau ada.',
        },
        {
          judul: 'Batasan',
          teks: 'Hal yang harus dipatuhi atau dihindari. Misalnya panjang maksimal, gaya bahasa, atau "jangan menambah informasi yang tidak aku berikan".',
        },
        {
          judul: 'Bentuk hasil',
          teks: 'Mau berupa apa? Pesan chat, daftar, tabel, naskah, atau tiga pilihan judul untuk dipilih.',
        },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Konteks',
      arti: 'Semua keterangan yang membantu AI memahami situasimu. Termasuk apa yang sudah dibicarakan di obrolan yang sama.',
    },
    { jenis: 'subjudul', teks: 'Lihat bedanya' },
    {
      jenis: 'banding',
      kabur: 'Buatkan pengumuman kerja bakti.',
      jelas: 'Buatkan pesan untuk grup chat warga RT, mengajak kerja bakti membersihkan selokan hari Minggu jam 7 pagi, kumpul di pos ronda. Minta warga bawa sapu atau cangkul kalau punya. Bahasanya ramah dan sopan, tidak kaku. Maksimal 80 kata. Jangan menambah informasi yang tidak aku sebut.',
      alasan: [
        'AI tahu siapa pembacanya, jadi gaya bahasanya bisa pas.',
        'Hari, jam, dan tempat sudah ada, jadi ia tidak perlu mengarang.',
        'Batas panjang membuat hasilnya enak dibaca di ponsel.',
        'Larangan menambah informasi mengurangi risiko muncul hal rekaan, seperti konsumsi yang tidak pernah kamu janjikan.',
      ],
    },
    { jenis: 'subjudul', teks: 'Kalau kamu sendiri belum tahu maunya' },
    {
      jenis: 'paragraf',
      teks: 'Itu wajar. Kamu tidak harus menulis perintah sempurna sejak awal. Minta AI bertanya dulu. Dari pertanyaannya, kamu jadi sadar ada hal yang belum kamu pikirkan.',
    },
    {
      jenis: 'prompt',
      judul: 'Suruh AI bertanya dulu',
      isi: `Aku mau [apa yang ingin dibuat] untuk [keperluannya].
Sebelum mengerjakan, tanyakan dulu hal yang perlu kamu tahu. Tanya satu per satu, paling banyak lima pertanyaan. Kalau aku jawab "terserah", kasih saran dan sebutkan alasannya.`,
    },
    { jenis: 'subjudul', teks: 'Beri contoh kalau punya' },
    {
      jenis: 'paragraf',
      teks: 'Gaya sulit dijelaskan dengan kata sifat. "Santai" bagimu belum tentu sama dengan "santai" menurut AI. Tempel satu contoh tulisan yang kamu suka, lalu minta ia meniru gayanya. Hapus dulu nama dan data orang lain dari contoh itu.',
    },
    { jenis: 'subjudul', teks: 'Perbaiki, jangan menyerah' },
    {
      jenis: 'paragraf',
      teks: 'Jawaban pertama itu draf. Balas di obrolan yang sama dengan koreksi yang spesifik. "Kurang bagus" tidak memberi petunjuk. "Paragraf kedua terlalu panjang, potong jadi dua kalimat" bisa langsung ia kerjakan.',
    },
    {
      jenis: 'cerita',
      teks: 'Situs yang sedang kamu baca ini pernah salah arah karena perintah yang keliru. Orang yang sudah terbiasa memakai AI pun bisa kena. Jadi kalau hasilmu meleset, baca lagi perintahmu sebelum menyalahkan diri sendiri.',
    },
    {
      jenis: 'catatan',
      teks: 'Perintah panjang belum tentu jelas. Tulis yang memang berpengaruh pada hasil, dan buang basa-basinya kalau mau.',
    },
    { jenis: 'subjudul', teks: 'Contoh percakapan yang membaik' },
    {
      jenis: 'paragraf',
      teks: 'Perintah pertama: "Balas pesan pelanggan yang komplain." Hasilnya sopan tapi umum, dan menjanjikan uang kembali. Padahal kamu tidak pernah bilang bisa mengembalikan uang.',
    },
    {
      jenis: 'paragraf',
      teks: 'Koreksi pertama: "Jangan janjikan uang kembali. Tawarkan kirim ulang besok." Sekarang janjinya benar, tapi pesannya terlalu panjang.',
    },
    {
      jenis: 'paragraf',
      teks: 'Koreksi kedua: "Jadikan tiga kalimat. Kalimat pertama minta maaf, kalimat kedua tawaran kirim ulang, kalimat ketiga tanya jam berapa bisa diterima." Hasilnya sudah bisa dikirim setelah dibaca sekali lagi.',
    },
    {
      jenis: 'paragraf',
      teks: 'Perhatikan bahwa dua koreksi itu sebenarnya bisa ditulis di perintah awal. Setiap kali kamu mengoreksi, catat apa yang tadi lupa kamu sebut. Lama-lama perintah pertamamu makin lengkap.',
    },
    { jenis: 'subjudul', teks: 'Simpan yang berhasil' },
    {
      jenis: 'paragraf',
      teks: 'Kalau sebuah perintah memberi hasil bagus, simpan di aplikasi catatan. Ganti bagian yang berubah dengan tanda kurung siku, seperti [nama acara] atau [jam]. Lain kali kamu tinggal mengisi. Contoh perintah di panduan ini juga memakai cara itu, jadi ganti dulu isi kurungnya sebelum dikirim.',
    },
    { jenis: 'subjudul', teks: 'Cek cepat sebelum mengirim' },
    {
      jenis: 'paragraf',
      teks: 'Baca perintahmu sekali, lalu bayangkan orang asing yang menerimanya. Apakah ia bisa mengerjakan tanpa bertanya balik? Kalau tidak, keterangan yang akan ia tanyakan itulah yang perlu kamu tambahkan.',
    },
    {
      jenis: 'paragraf',
      teks: 'Perhatikan juga kata seperti "ini", "yang tadi", atau "seperti biasa". Kamu tahu maksudnya. AI belum tentu, apalagi di obrolan baru. Ganti dengan nama bendanya, atau tempel teks yang kamu maksud.',
    },
    {
      jenis: 'latihan',
      tugas: 'Ubah perintah "kasih ide menu masakan" menjadi perintah yang jelas, lalu bandingkan hasil keduanya.',
      petunjuk: [
        'Tulis tujuannya: untuk siapa dan untuk berapa hari.',
        'Tambahkan konteks: bahan yang ada di dapur, alat masak, waktu yang kamu punya.',
        'Sebutkan batasan, misalnya makanan yang tidak disukai.',
        'Tentukan bentuk hasilnya.',
        'Kirim versi pendek dan versi panjang di dua obrolan terpisah.',
      ],
      contoh: 'Susun menu makan malam untuk 5 hari, untuk dua orang dewasa. Aku cuma punya satu kompor dan waktu masak paling lama 30 menit. Di rumah ada telur, tempe, tahu, bayam, dan beras. Kami tidak suka makanan bersantan. Buat tabel berisi hari, nama masakan, dan bahan yang perlu dibeli.',
    },
  ],
};

export default bab;
