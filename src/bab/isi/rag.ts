import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'rag',
  nomor: 12,
  judul: 'RAG: cari dulu, baru jawab',
  ringkas: 'Supaya AI menjawab dari dokumenmu, dan kamu bisa mengecek sumbernya.',
  menitBaca: 4,
  isi: [
    // Badan utama: harus utuh tanpa bagian istilah tambahan di bawah.
    {
      jenis: 'paragraf',
      teks: 'Mesin cucimu berhenti dan menampilkan "E3". AI belum membaca buku petunjuknya, jadi ia menebak dari ingatan latihannya. Jawaban yang benar ada di satu halaman buku itu. Arti kode seperti ini berbeda di tiap merek, jadi pakai buku petunjuk mesinmu sendiri.',
    },
    { jenis: 'subjudul', teks: 'Potong dulu dokumennya' },
    {
      jenis: 'paragraf',
      teks: 'Kamu mau naik bus membawa kucing. Aturan busnya panjang, jadi dipotong dulu supaya AI cukup membaca bagian yang cocok.',
    },
    {
      jenis: 'geser',
      judul: 'Ubah ukuran potongannya, lihat nasib kucingnya',
      gambar: 'rag-potong',
      kendali: 'Ukuran potongan',
      ujung: ['Kecil', 'Besar'],
      tahap: [
        {
          perintah: 'Yang terbawa: kucing boleh ikut.',
          akibat: 'Syaratnya tertinggal di potongan lain. Kucingmu ditolak.',
        },
        {
          perintah: 'Yang terbawa: kucing boleh ikut, asal di dalam kandang.',
          akibat: 'Aturan dan syaratnya terbawa bersama. Kucingmu boleh naik.',
        },
        {
          perintah: 'Yang terbawa: jam berangkat, koper, kucing, kandang, rokok, tiket.',
          akibat: 'Syaratnya ada, tapi terselip di antara aturan lain.',
        },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Chunk',
      arti: 'Satu potongan dokumen, seperti bagian yang terbawa di gambar tadi. Kegiatan memotongnya disebut chunking.',
    },
    { jenis: 'subjudul', teks: 'Cari yang cocok, lalu jawab' },
    { jenis: 'adegan', nama: 'rag-arsip' },
    {
      jenis: 'paragraf',
      teks: 'Tiap potongan diberi angka makna, seperti di bab Embedding. Pertanyaanmu juga. Beberapa potongan yang paling dekat diberikan ke AI, lalu ia menjawab dari situ dan menyebut sumbernya.',
    },
    {
      jenis: 'istilah',
      kata: 'RAG',
      arti: 'Cara kerja tadi: cari dulu di dokumen, baru jawab dari yang ditemukan. Singkatan dari Retrieval-Augmented Generation.',
    },
    { jenis: 'subjudul', teks: 'Salah lembar, salah jawaban' },
    {
      jenis: 'pilih',
      judul: 'Bus terakhir hari Minggu jam berapa?',
      gambar: 'rag-halte',
      pilihan: [
        {
          nama: 'Hari kerja',
          isi: 'Senin sampai Jumat: bus terakhir pukul 22.00.',
          akibat: 'Harinya beda. Kamu datang jam 22, busnya sudah pergi.',
        },
        {
          nama: 'Jadwal 2024',
          isi: 'Jadwal 2024. Hari Minggu: bus terakhir pukul 21.00.',
          akibat: 'Harinya benar, jadwalnya usang. Busnya sudah pergi.',
        },
        {
          nama: 'Hari Minggu',
          isi: 'Hari Minggu: bus terakhir pukul 20.00.',
          akibat: 'Lembarnya tepat. Kamu datang jam 20, busnya masih ada.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Ketiganya sama-sama soal bus terakhir, jadi yang keliru gampang ikut terambil. AI menjawab dari lembar mana pun yang ia terima. Keluarkan dokumen lama, dan sebut hari atau tahunnya saat bertanya.',
    },
    { jenis: 'subjudul', teks: 'Buka sumbernya' },
    { jenis: 'adegan', nama: 'rag-koper' },
    {
      jenis: 'istilah',
      kata: 'Sitasi',
      arti: 'Penunjuk ke asal jawaban, misalnya nomor yang bisa diketuk. Sumbernya bisa benar, tapi AI salah membacanya.',
    },
    {
      jenis: 'catatan',
      teks: 'Baca kalimat asli dan tanggal dokumennya sebelum bertindak, terutama untuk uang, kesehatan, dan hukum.',
    },
    {
      jenis: 'prompt',
      judul: 'Jawab dari dokumen ini saja',
      isi: `Jawab hanya dari dokumen yang aku lampirkan: [pertanyaan].
Salin kalimat aslinya dan sebut halamannya. Tulis juga syarat dan pengecualiannya. Kalau tidak ada di dokumen, bilang saja. Jangan ditebak.`,
    },
    { jenis: 'subjudul', teks: 'Kapan perlu, kapan tidak' },
    {
      jenis: 'daftar',
      butir: [
        'Satu dokumen pendek: lampirkan saja. AI bisa membaca semuanya.',
        'Banyak dokumen, satu pertanyaan khusus: di sini RAG berguna.',
        'Ringkasan satu buku utuh: RAG kurang pas, karena yang dibawa cuma beberapa potongan.',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Kamu bisa menemuinya di Gemini Notebook, dulu NotebookLM. Ia menjawab dari dokumen unggahanmu dan menunjukkan kutipannya. Di Claude berbayar, Proyek beralih ke cara ini saat isinya hampir melewati batas.',
    },

    // Istilah tambahan: opsional seluruhnya.
    { jenis: 'subjudul', teks: 'Istilah lain, kalau penasaran' },
    { jenis: 'paragraf', teks: 'Bagian ini boleh dilewati.' },
    {
      jenis: 'rincian',
      judul: 'Retrieval, vector database, dan top-k',
      teks: [
        'Retrieval adalah langkah mencarinya. Di gambar rak tadi, itu tangga kuning yang berhenti di map yang cocok.',
        'Vector database adalah raknya: tempat menyimpan potongan bersama angka maknanya.',
        'Top-k adalah jumlah lembar yang dibawa turun. Terlalu sedikit, yang benar bisa tertinggal. Terlalu banyak, yang tidak perlu ikut terbaca.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Overlap',
      teks: [
        'Ujung satu potongan diulang di awal potongan berikutnya, supaya aturan dan syaratnya lebih jarang terpisah.',
        'Contohnya, layanan pencarian file OpenAI bawaannya memakai potongan 800 token, dan 400 di antaranya berulang. Ukuran yang pas tergantung dokumennya.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Grounding',
      teks: [
        'Membuat jawaban AI berpijak pada sumber tertentu. RAG salah satu caranya. Tebakan bisa berkurang, tapi tidak hilang.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Peneliti menguji tiga alat hukum yang memakai RAG. Jawaban kelirunya 17 sampai 33 persen, tergantung alatnya. Hasilnya terbit pada 2025, dan alatnya mungkin sudah berubah.',
        'Tiga kalimat jadwal tadi diuji dengan satu model embedding. Nilai kemiripannya 0,88, 0,86, dan 0,86. Hampir tidak bisa dibedakan.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Tanyakan satu hal dari buku petunjuk alat di rumahmu, lalu cek sampai ke kalimat aslinya.',
      petunjuk: [
        'Pilih dokumen tanpa data pribadi.',
        'Tanya dulu tanpa melampirkannya. Catat jawabannya.',
        'Lampirkan dokumennya, lalu pakai perintah "Jawab dari dokumen ini saja".',
        'Buka halaman yang ia sebut. Cocokkan kalimatnya.',
      ],
      contoh:
        'Pertanyaanku: berapa lama garansi kipas anginku? Tanpa buku, AI menjawab satu tahun. Dengan buku, dua tahun, halaman 14. Kubuka halamannya: dua tahun untuk motornya, enam bulan untuk bagian lain. Syarat itu tidak ia sebut.',
    },
  ],
};

export default bab;
