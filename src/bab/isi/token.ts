import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'token',
  nomor: 9,
  judul: 'Token',
  ringkas: 'Cara AI memotong tulisan, dan kenapa jumlah potongannya menentukan biaya dan batas.',
  menitBaca: 4,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Sebelum dibaca AI, tulisanmu dipotong dulu menjadi keping kecil. "Aku mau cilok" berisi tiga kata, tapi menjadi empat keping. Kata "cilok" tidak punya keping sendiri, jadi disusun dari "cil" dan "ok".',
    },
    {
      jenis: 'istilah',
      kata: 'Token',
      arti: 'Satu keping teks yang dibaca atau ditulis AI. Isinya bisa satu kata, sebagian kata, angka, atau tanda baca.',
    },
    { jenis: 'subjudul', teks: 'Disingkat belum tentu hemat' },
    {
      jenis: 'pilih',
      judul: 'Ganti tulisannya, lihat kepingnya',
      gambar: 'token-keping',
      pilihan: [
        {
          nama: 'Biasa',
          isi: 'Bes | ok | makan | di | rumah | .',
          akibat: 'Enam token. Kata yang umum tetap utuh.',
        },
        {
          nama: 'Disingkat',
          isi: 'B | sk | m | kn | d | rm | h | .',
          akibat: 'Delapan token. Hurufnya berkurang, kepingnya bertambah.',
        },
        {
          nama: 'Bahasa Jawa',
          isi: 'Ses | uk | mangan | ing | oma | h | .',
          akibat: 'Tujuh token. "Sesuk" dan "omah" terbelah dua.',
        },
        {
          nama: 'Bahasa Inggris',
          isi: 'Eat | at | home | tomorrow | .',
          akibat: 'Lima token. Semua katanya utuh.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Kata yang sering muncul biasanya punya keping sendiri. Singkatan dan kata yang jarang disusun dari keping kecil. Jadi tulis saja kata lengkapnya, supaya kamu dan AI sama-sama gampang membacanya.',
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana potongan ini',
      teks: [
        'Potongan di bab ini diperiksa dengan Tokenizer milik OpenAI pada Desember 2026. Model lain bisa memotong di tempat lain, jadi jumlahnya bisa berbeda.',
        'Spasi sebenarnya ikut menempel di depan kata. Di gambar, spasinya tidak ditampilkan supaya gampang dibaca.',
      ],
    },
    { jenis: 'subjudul', teks: 'Pergi dihitung, pulang juga dihitung' },
    { jenis: 'adegan', nama: 'token-balasan' },
    {
      jenis: 'paragraf',
      teks: 'Tulisanmu dan balasan AI sama-sama dihitung. Layanan untuk pembuat aplikasi menagih per token, dan token balasan sering lebih mahal. Di aplikasi chat, yang terasa biasanya jatahmu lebih cepat habis.',
    },
    {
      jenis: 'rincian',
      judul: 'Yang ikut terhitung tanpa terlihat',
      teks: [
        'Foto dan file yang kamu kirim juga diubah menjadi token.',
        'Sebagian model berpikir dulu sebelum menjawab. Proses berpikirnya dihitung sebagai balasan, walaupun yang tampil cuma satu kalimat.',
        'Jumlah mobil dan lembar uang pada gambar hanya contoh, bukan hasil pengukuran.',
      ],
    },
    { jenis: 'subjudul', teks: 'Buang yang tidak perlu' },
    {
      jenis: 'samar',
      judul: 'Ketuk untuk memendekkan struknya',
      gambar: 'token-hemat',
      sisa: 'Struknya panjang. Apa yang bisa dipendekkan?',
      kalimat: [
        'Ini ',
        {
          samar: 'satu buku resep',
          jelas: 'halaman resep cilok',
          akibat: 'Kirimanmu memendek. Resep lain tidak ikut dibaca.',
        },
        '. Buatkan ',
        {
          samar: 'penjelasan lengkap',
          jelas: 'daftar belanjanya',
          akibat: 'Balasannya langsung ke yang kamu perlukan.',
        },
        ', ',
        {
          samar: 'lima versi',
          jelas: 'satu versi pendek',
          akibat: 'Cukup satu jawaban. Kalau kurang pas, minta lagi.',
        },
        '.',
      ],
      lengkap: 'Struknya pendek, dan kamu tetap bisa belanja.',
    },
    {
      jenis: 'prompt',
      judul: 'Minta jawaban seperlunya',
      isi: `[Tulis pertanyaanmu]
Jawab paling banyak [jumlah] baris. Mulai langsung dari jawabannya, tanpa pembuka. Kalau ada hal penting yang tidak muat, sebutkan di baris terakhir supaya aku bisa bertanya lagi.`,
    },
    {
      jenis: 'catatan',
      teks: 'Jangan membuang keterangan yang AI perlukan. Kalau ia salah tebak dan kamu harus mengulang, token yang terpakai bisa malah lebih banyak.',
    },
    { jenis: 'subjudul', teks: 'Kalau jawabannya terputus' },
    { jenis: 'adegan', nama: 'token-batas' },
    {
      jenis: 'paragraf',
      teks: 'Satu balasan punya batas token. Begitu batasnya tercapai, AI berhenti, walaupun kalimatnya belum selesai. Cek bagian akhirnya, lalu minta ia melanjutkan.',
    },
    {
      jenis: 'prompt',
      judul: 'Lanjutkan yang terputus',
      isi: `Jawabanmu berhenti di "[salin kalimat terakhirnya]". Lanjutkan dari situ. Jangan mengulang dari awal.`,
    },
    {
      jenis: 'rincian',
      judul: 'Batasnya ada tiga',
      teks: [
        'Batas satu balasan: jawaban terputus di tengah. Minta ia melanjutkan.',
        'Jatah pemakaian: aplikasi memintamu menunggu. Seberapa cepat habisnya tergantung panjang obrolan, model, dan paketmu.',
        'Batas satu obrolan: percakapannya sudah terlalu panjang. Ini dibahas di bab berikutnya.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Kenapa ia bisa salah menghitung huruf',
      teks: [
        'AI menerima "cilok" sebagai dua keping, jadi lima hurufnya tidak langsung terlihat olehnya. Itu salah satu dugaan kenapa hitungan hurufnya kadang meleset. Para peneliti belum sepakat soal penyebab utamanya.',
        'Kalau jumlah huruf penting, misalnya untuk spanduk, hitung sendiri.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Kirim satu pertanyaan ke dua obrolan baru: yang pertama tanpa batas panjang, yang kedua dengan batas.',
      petunjuk: [
        'Pilih pertanyaan sehari-hari yang jawabannya akan kamu pakai.',
        'Di obrolan kedua, tambahkan "paling banyak lima baris".',
        'Tandai bagian jawaban panjang yang benar-benar kamu pakai.',
        'Cek apakah ada hal penting yang hilang di jawaban pendek.',
      ],
      contoh:
        'Pertanyaan: cara menyimpan cabai supaya awet. Dari jawaban panjang, yang terpakai cuma soal wadah dan suhu. Jawaban pendek memuat keduanya, tapi tidak menyebut cabainya harus kering dulu. Lain kali batasnya dinaikkan jadi delapan baris.',
    },
  ],
};

export default bab;
