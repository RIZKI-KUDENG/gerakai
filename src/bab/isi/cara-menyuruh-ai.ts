import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'cara-menyuruh-ai',
  nomor: 2,
  judul: 'Cara menyuruh AI',
  ringkas: 'Tulis perintah yang berisi tujuan, konteks, batasan, dan bentuk hasil supaya jawabannya tidak meleset.',
  menitBaca: 4,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'AI hanya punya apa yang kamu tulis. Bagian yang kosong akan ia tebak sendiri, dan tebakannya sering beda dari maumu.',
    },
    { jenis: 'subjudul', teks: 'Empat bahan perintah' },
    { jenis: 'adegan', nama: 'cara-menyuruh-ai-bahan' },
    {
      jenis: 'langkah',
      butir: [
        { judul: 'Tujuan', teks: 'Untuk apa hasilnya dipakai, misalnya supaya tetangga datang kerja bakti.' },
        { judul: 'Konteks', teks: 'Keterangan yang perlu ia tahu, seperti siapa pembacanya dan apa yang sudah terjadi.' },
        { judul: 'Batasan', teks: 'Hal yang harus dipatuhi, misalnya "jangan menambah informasi yang tidak aku berikan".' },
        { judul: 'Bentuk hasil', teks: 'Pesan chat, daftar, tabel, atau tiga pilihan judul.' },
      ],
    },
    {
      jenis: 'racik',
      judul: 'Coba ketuk bahannya',
      gambar: 'cara-menyuruh-ai-racik',
      awal: 'Buatkan tulisan jualan risol.',
      bahan: [
        {
          nama: 'Tujuan',
          isi: 'Supaya tetangga pesan untuk arisan.',
          akibat: 'AI tahu tulisannya untuk siapa.',
        },
        {
          nama: 'Konteks',
          isi: 'Isinya ayam, harganya 3 ribu, pesan paling lambat Jumat.',
          akibat: 'AI tidak perlu mengarang harga.',
        },
        {
          nama: 'Batasan',
          isi: 'Jangan menulis "terenak se-Indonesia".',
          akibat: 'AI tahu apa yang tidak boleh ditulis.',
        },
        {
          nama: 'Bentuk',
          isi: 'Jadikan pesan chat, paling banyak 40 kata.',
          akibat: 'AI tahu hasilnya harus sependek apa.',
        },
      ],
      lengkap: 'Lengkap. AI tinggal mengerjakan, kamu tinggal memeriksa.',
    },
    { jenis: 'subjudul', teks: 'Lihat bedanya' },
    {
      jenis: 'geser',
      judul: 'Geser suratnya dari kabur ke jelas',
      gambar: 'cara-menyuruh-ai-geser',
      tahap: [
        {
          perintah: 'Buatkan pengumuman kerja bakti.',
          akibat: 'Grup ramai bertanya: buat siapa, jam berapa, di mana, bawa apa?',
        },
        {
          perintah: 'Buatkan pengumuman kerja bakti untuk grup chat warga RT.',
          akibat: 'Warga tahu pesannya untuk mereka. Jamnya belum ada.',
        },
        {
          perintah:
            'Buatkan pengumuman kerja bakti untuk grup chat warga RT. Hari Minggu jam 7 pagi.',
          akibat: 'Waktunya jelas. Kumpulnya di mana?',
        },
        {
          perintah:
            'Buatkan pengumuman kerja bakti untuk grup chat warga RT. Hari Minggu jam 7 pagi, kumpul di pos ronda.',
          akibat: 'Tempatnya jelas. Tinggal alatnya.',
        },
        {
          perintah:
            'Buatkan pengumuman kerja bakti untuk grup chat warga RT. Hari Minggu jam 7 pagi, kumpul di pos ronda. Minta bawa sapu atau cangkul kalau punya. Maksimal 80 kata, dan jangan menambah informasi yang tidak aku sebut.',
          akibat: 'Tidak ada yang bertanya lagi. Warga tinggal datang.',
        },
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Kenapa yang jelas lebih berhasil',
      teks: [
        'Hari, jam, dan tempat sudah ada, jadi AI tidak perlu mengarang.',
        'Larangan menambah informasi mengurangi risiko muncul hal rekaan, seperti konsumsi yang tidak pernah kamu janjikan.',
      ],
    },
    { jenis: 'subjudul', teks: 'Kalau kamu sendiri belum tahu maunya' },
    { jenis: 'adegan', nama: 'cara-menyuruh-ai-tanya' },
    {
      jenis: 'paragraf',
      teks: 'Minta AI bertanya dulu. Dari pertanyaannya, kamu jadi sadar ada hal yang belum kamu pikirkan.',
    },
    {
      jenis: 'prompt',
      judul: 'Suruh AI bertanya dulu',
      isi: `Aku mau [apa yang ingin dibuat] untuk [keperluannya].
Sebelum mengerjakan, tanyakan dulu hal yang perlu kamu tahu. Tanya satu per satu, paling banyak lima pertanyaan. Kalau aku jawab "terserah", kasih saran dan sebutkan alasannya.`,
    },    { jenis: 'subjudul', teks: 'Perbaiki, jangan menyerah' },
    { jenis: 'adegan', nama: 'cara-menyuruh-ai-percakapan' },
    {
      jenis: 'paragraf',
      teks: 'Jawaban pertama itu draf. Balas di obrolan yang sama dengan koreksi yang spesifik. "Kurang bagus" tidak memberi petunjuk.',
    },
    {
      jenis: 'rincian',
      judul: 'Baca isi koreksinya',
      teks: [
        'Perintah pertama: "Balas pesan pelanggan yang komplain." Hasilnya menjanjikan uang kembali, padahal kamu tidak pernah menyebutnya.',
        'Koreksi pertama: "Jangan janjikan uang kembali. Tawarkan kirim ulang besok."',
        'Koreksi kedua: "Jadikan tiga kalimat: minta maaf, tawaran kirim ulang, lalu tanya jam berapa bisa diterima."',
        'Catat apa yang tadi lupa kamu sebut. Lama-lama perintah pertamamu makin lengkap.',
      ],
    },
    {
      jenis: 'cerita',
      teks: 'Situs yang sedang kamu baca ini pernah salah arah karena perintah yang keliru. Orang yang sudah terbiasa memakai AI pun bisa kena. Jadi kalau hasilmu meleset, baca lagi perintahmu sebelum menyalahkan diri sendiri.',
    },    {
      jenis: 'catatan',
      teks: 'Perintah panjang belum tentu jelas. Tulis yang memang berpengaruh pada hasil, dan buang basa-basinya kalau mau.',
    },    { jenis: 'subjudul', teks: 'Beri contoh kalau punya' },
    {
      jenis: 'paragraf',
      teks: '"Santai" bagimu belum tentu sama dengan "santai" menurut AI. Tempel satu tulisan yang kamu suka dan minta ia meniru gayanya. Hapus dulu nama dan data orang lain.',
    },
    { jenis: 'subjudul', teks: 'Cek cepat sebelum mengirim' },
    {
      jenis: 'samar',
      judul: 'Ketuk kata yang samar',
      gambar: 'cara-menyuruh-ai-samar',
      kalimat: [
        'Ringkas ',
        { samar: 'ini', jelas: 'undangan arisan di bawah' },
        ', gayanya seperti ',
        { samar: 'yang tadi', jelas: 'pesan kerja bakti kemarin' },
        ', panjangnya ',
        { samar: 'seperti biasa', jelas: 'tiga kalimat' },
        '.',
      ],
      lengkap: 'Sekarang AI melihat hal yang sama denganmu. Jangan lupa tempel teksnya.',
    },
    { jenis: 'subjudul', teks: 'Simpan yang berhasil' },
    {
      jenis: 'paragraf',
      teks: 'Simpan perintah yang bagus di aplikasi catatan. Ganti bagian yang berubah dengan kurung siku, seperti [nama acara], lalu isi lagi lain kali.',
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
    },  ],
};

export default bab;
