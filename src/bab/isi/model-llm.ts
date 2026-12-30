import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'model-llm',
  nomor: 8,
  judul: 'Model dan LLM',
  ringkas: 'Beda LLM, model, dan agent, dan kapan model kecil sudah cukup.',
  menitBaca: 4,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Satu aplikasi AI bisa punya beberapa model. Yang kecil biasanya lebih cepat. Yang besar lebih sanggup saat syaratnya banyak. Kamu tidak selalu butuh yang besar.',
    },
    { jenis: 'subjudul', teks: 'LLM, model, dan agent' },
    { jenis: 'adegan', nama: 'model-llm-kios' },
    {
      jenis: 'istilah',
      kata: 'LLM',
      arti: 'Jenis model yang dilatih dengan sangat banyak teks, sehingga bisa mengolah dan menulis bahasa. Singkatan dari large language model.',
    },
    {
      jenis: 'istilah',
      kata: 'Model',
      arti: 'Satu AI tertentu, lengkap dengan nama dan versinya. Banyak yang berupa LLM, ada juga yang khusus membuat gambar atau suara.',
    },
    {
      jenis: 'istilah',
      kata: 'Agent',
      arti: 'Model yang diberi alat dan boleh menentukan langkahnya sendiri. Cara kerjanya punya bab sendiri nanti.',
    },
    {
      jenis: 'rincian',
      judul: 'Cara membaca nama model',
      teks: [
        'Namanya biasanya memuat merek, nomor versi, dan nama seri. Contoh yang beredar pada 30 Desember 2026: GPT-6.2 Sol dan Claude Opus 5.6. Saat kamu membaca ini, mungkin sudah ada yang baru.',
        'Nomor versi yang lebih tinggi belum tentu model yang lebih besar. Baca keterangan singkat di daftar pilihannya.',
        'Nama aplikasi bisa berbeda dari nama modelnya. ChatGPT adalah aplikasi, GPT adalah modelnya. Claude dipakai untuk keduanya.',
      ],
    },
    { jenis: 'subjudul', teks: 'Lihat dulu tugasnya' },
    {
      jenis: 'pilih',
      judul: 'Ganti tugasnya, lihat siapa yang sampai',
      gambar: 'model-llm-tugas',
      pilihan: [
        {
          nama: 'Ide lauk',
          isi: 'Beri lima ide lauk untuk nanti malam.',
          akibat: 'Dua-duanya bisa. Yang kecil biasanya sampai lebih dulu.',
        },
        {
          nama: 'Rapikan pesan',
          isi: 'Rapikan ejaan pesan untuk grup RT ini.',
          akibat: 'Yang kecil cukup. Sekali baca, kamu tahu hasilnya pas.',
        },
        {
          nama: 'Pilih kontrakan',
          isi: 'Bandingkan tiga kontrakan ini dari harga, jarak, dan syarat sewanya.',
          akibat: 'Banyak yang ditimbang. Coba yang besar, lalu cek lagi.',
        },
        {
          nama: 'Dosis obat',
          isi: 'Berapa dosis obat ini untuk anakku?',
          akibat: 'Jangan andalkan keduanya. Tanya apoteker atau dokter.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Pakai yang kecil kalau tugasnya pendek dan hasilnya gampang dinilai. Coba yang besar kalau langkah atau syaratnya banyak. Keduanya tetap bisa salah.',
    },
    { jenis: 'subjudul', teks: 'Mulai kecil atau langsung besar' },
    {
      jenis: 'urut',
      judul: 'Susun langkahnya, lihat sisa benangnya',
      gambar: 'model-llm-urutan',
      awal: 'Benangnya masih penuh. Ketuk langkah yang pertama.',
      potongan: [
        {
          nama: 'Model kecil',
          isi: 'Kerjakan dengan model kecil.',
          akibat: 'Benangnya cuma terpakai sedikit.',
        },
        {
          nama: 'Cek hasilnya',
          isi: 'Cek hasilnya.',
          akibat: 'Mengecek tidak memakai benang, cuma waktumu.',
        },
        {
          nama: 'Model besar',
          isi: 'Kerjakan dengan model besar.',
          akibat: 'Benangnya terpakai banyak.',
        },
      ],
      selesai: {
        '012': 'Naik hanya kalau hasilnya kurang. Pas untuk urusan harian.',
        '210': 'Dapat contoh bagus dulu, lalu yang kecil meneruskan.',
        '021': 'Yang besar ikut jalan, padahal yang kecil belum dicek.',
        '201': 'Dua hasil menunggu dicek. Kalau beda, pakai yang mana?',
        '102': 'Dicek sebelum ada hasilnya. Jawaban terakhir lolos saja.',
        '120': 'Dicek sebelum ada hasilnya. Jawaban terakhir lolos saja.',
      },
    },
    {
      jenis: 'paragraf',
      teks: 'Model yang lebih besar biasanya lebih cepat menghabiskan jatah. Untuk tugas yang berulang, coba yang besar sekali, lalu uji apakah yang kecil bisa meneruskan. Cara jatah dihitung ada di bab berikutnya, Token.',
    },
    {
      jenis: 'prompt',
      judul: 'Bandingkan dua jawaban',
      isi: `Tugasnya: [tulis tugas dan semua syaratnya]
Jawaban A: [tempel]
Jawaban B: [tempel]
Untuk tiap syarat, tunjukkan bagian jawaban yang memenuhinya, atau tulis "tidak ada". Jangan pilih pemenangnya. Biar aku yang memutuskan.`,
    },
    {
      jenis: 'catatan',
      teks: 'Model besar tetap bisa mengarang. Untuk urusan kesehatan, hukum, dan uang, tanya orang yang ahli sebelum bertindak.',
    },
    { jenis: 'subjudul', teks: 'Aplikasinya sama, modelnya bisa berganti' },
    { jenis: 'adegan', nama: 'model-llm-ganti' },
    {
      jenis: 'paragraf',
      teks: 'Sebagian aplikasi memilihkan model untukmu. Saat jatah habis, obrolanmu juga bisa diteruskan model yang lebih kecil. Kalau jawabannya tiba-tiba terasa beda, cek nama modelnya.',
    },
    {
      jenis: 'rincian',
      judul: 'Di mana melihatnya',
      teks: [
        'Cari nama model di dekat kotak pesan. Letaknya berbeda di tiap aplikasi, dan sebagian paket tidak menampilkannya.',
        'Kadang yang bisa diatur adalah lama berpikirnya. Modelnya tetap sama, hanya diberi waktu lebih banyak.',
        'Model lama juga bisa dihentikan. Obrolan yang memakainya lalu dilanjutkan model yang lebih baru.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Kirim satu tugas yang sama ke dua model, lalu cari bedanya.',
      petunjuk: [
        'Pilih tugas dengan tiga syarat yang bisa kamu cek sendiri.',
        'Salin perintah yang sama persis ke dua obrolan baru.',
        'Kalau aplikasimu tidak punya pilihan model, pakai dua aplikasi.',
        'Catat syarat yang terlewat, dan mana yang selesai lebih dulu.',
      ],
      contoh:
        'Tugas: menu makan malam lima hari, tanpa santan, belanja sekali. Jawaban pertama selesai lebih dulu, tapi hari Rabu ada opor. Jawaban kedua memenuhi semua syarat. Untuk sekadar ide lauk, lain kali cukup yang pertama.',
    },
  ],
};

export default bab;
