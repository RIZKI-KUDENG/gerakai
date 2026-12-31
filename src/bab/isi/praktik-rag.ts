import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'praktik-rag',
  nomor: 17,
  judul: 'Praktik: tanya jawab dari dokumenmu sendiri',
  ringkas: 'Pilih panduan yang aman, tanyakan isinya, lalu periksa jawabannya sampai ke sumber.',
  menitBaca: 5,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Di map balai warga ada panduan terbaru, jadwal, aturan lama, dan daftar nomor pribadi. Pilih bahan yang masih berlaku dan aman dibaca AI.',
    },
    {
      jenis: 'paragraf',
      teks: 'Contoh dokumennya rekaan: panduan balai 2026 menyebut tutup pukul 21.00 dan permohonan paling awal 30 hari sebelum acara. Soal parkir tidak dibahas.',
    },
    { jenis: 'subjudul', teks: 'Pilih bahan yang akan dibaca' },
    {
      jenis: 'racik',
      judul: 'Masukkan dokumen balai',
      gambar: 'praktik-rag-berkas',
      awal: 'Sumber yang dipilih muncul di map kerja.',
      bahan: [
        {
          nama: 'Aturan 2026',
          isi: 'Aturan balai versi 2026.',
          akibat: 'Panduan terbaru masuk. Pastikan tahun dan isinya cocok.',
        },
        {
          nama: 'Jadwal pekan ini',
          isi: 'Jadwal pemakaian balai pekan ini.',
          akibat: 'Jadwal yang sedang dipakai ikut terbaca.',
        },
        {
          nama: 'Formulir kosong',
          isi: 'Formulir peminjaman tanpa nama pengisi.',
          akibat: 'Formulir kosong bisa membantu menjawab soal pengisian.',
        },
      ],
      lengkap: 'Tiga sumber terpilih. Periksa lagi sebelum menambahkannya.',
    },
    {
      jenis: 'adegan',
      nama: 'praktik-rag-pindai',
    },
    {
      jenis: 'paragraf',
      teks: 'Dokumentasi Google menyebut beberapa jenis gambar mungkin belum bekerja sebaik yang lain. Periksa pratinjau foto atau pindai, lalu ganti bila tulisannya tidak jelas.',
    },
    {
      jenis: 'catatan',
      teks: 'Jangan unggah nomor identitas, telepon, alamat, data kesehatan, kata sandi, atau dokumen rahasia. Pakai contoh rekaan atau salinan yang disamarkan.',
    },
    { jenis: 'subjudul', teks: 'Buat tempat bertanya' },
    {
      jenis: 'langkah',
      butir: [
        { judul: 'Buka', teks: 'Pilih NotebookLM, yang dokumentasi Google sebut Gemini Notebook. Akun tanpa paket berbayar memakai batas standar. Buat notebook baru.' },
        { judul: 'Masukkan', teks: 'Pilih Add sources, lalu tambahkan aturan, jadwal, dan formulir yang sudah kamu periksa.' },
        { judul: 'Tanya', teks: 'Di chat notebook, tulis pertanyaan. Minta jawaban hanya dari sumber serta nama berkas dan kutipan.' },
      ],
    },
    {
      jenis: 'prompt',
      judul: 'Minta jawaban yang bisa diperiksa',
      isi: `Jawab hanya dari sumber di notebook ini.
Sebutkan nama sumber dan kutipan pendek untuk setiap jawaban.
Kalau jawabannya tidak ada, tulis "Tidak kutemukan di dokumen". Jangan menebak.`,
    },
    {
      jenis: 'istilah',
      kata: 'Kutipan sumber',
      arti: 'Potongan dokumen yang ditunjuk jawaban. Buka kutipannya dan cocokkan dengan halaman asli.',
    },
    { jenis: 'subjudul', teks: 'Uji jawaban dan sumbernya' },
    {
      jenis: 'pilih',
      judul: 'Coba dua pertanyaan pada panduan balai',
      gambar: 'praktik-rag-uji',
      pilihan: [
        {
          nama: 'Ada di panduan',
          isi: 'Jam berapa balai tutup?',
          akibat: 'Jawaban baik menyebut jam serta sumber dan halaman yang memang memuatnya.',
        },
        {
          nama: 'Tidak ada',
          isi: 'Apakah parkir motor gratis?',
          akibat: 'Kalau aturan parkir tidak dimuat, jawaban baik mengaku tidak menemukannya.',
        },
      ],
    },
    {
      jenis: 'adegan',
      nama: 'praktik-rag-buka-sumber',
    },
    {
      jenis: 'paragraf',
      teks: 'Buka penunjuk sumber. Cocokkan kalimatnya, nomor halaman, dan tanggal dokumen. Kalau sumbernya tidak mendukung jawaban, jangan pakai jawaban itu.',
    },
    {
      jenis: 'paragraf',
      teks: 'Uji lagi setelah membetulkan dokumen. Tambahkan aturan parkir yang benar ke panduan, masukkan versi barunya, lalu ulangi pertanyaan tadi.',
    },
    {
      jenis: 'daftar',
      butir: [
        'Jam berapa balai tutup? Ada di panduan.',
        'Berapa hari sebelumnya boleh meminjam? Ada di panduan.',
        'Apakah parkir motor gratis? Tidak ada di panduan.',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Projects di ChatGPT juga menyimpan berkas dan petunjuk dalam satu tempat; akun Free mendukung sampai lima berkas per proyek. Projects di Claude tersedia untuk akun gratis, dengan batas lima proyek. Pilih yang sudah kamu punya jika lebih mudah.',
    },
    {
      jenis: 'rincian',
      judul: 'Sumber resmi dan batas paket',
      teks: [
        'Google Gemini Notebook Help: “Create a notebook”, “Add or discover new sources”, dan “Use chat in Gemini Notebook”. Akun tanpa paket berbayar memakai batas standar; batas dapat berubah. Google mencantumkan hingga 50 sumber untuk akun gratis.',
        'OpenAI Help Center: “Projects in ChatGPT”. Projects tersedia lintas paket; batas akun Free adalah lima berkas per proyek.',
        'Claude Help Center: “How can I create and manage projects?”. Akun gratis dapat membuat maksimal lima proyek. RAG otomatis saat basis pengetahuan mendekati batas konteks hanya dijelaskan untuk paket berbayar.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Buat tanya jawab dari dua atau tiga dokumen milikmu yang aman dibagikan.',
      petunjuk: [
        'Pilih satu panduan terbaru dan satu jadwal yang masih berlaku. Sisihkan dokumen lama dan rahasia.',
        'Pastikan tulisan terbaca, lalu masukkan berkas ke NotebookLM atau notebook Google yang tersedia di akunmu.',
        'Tanyakan dua hal yang jawabannya ada. Buka sumber dan cocokkan jawabannya.',
        'Tanyakan satu hal yang tidak tertulis. Nilai baik bila AI berkata tidak menemukan jawaban.',
        'Tambahkan informasi yang benar ke dokumen, masukkan versi terbaru, lalu uji lagi.',
      ],
      contoh: 'Pertanyaanku: jam berapa balai tutup? Jawabannya pukul 21.00, Panduan balai 2026 halaman 2. Kubuka halaman itu dan jamnya cocok. Kutanya parkir gratis atau tidak. AI mengaku tidak menemukan aturan itu. Setelah pengurus memastikan aturannya, kutambahkan ke panduan dan mengulang pertanyaan.',
    },
  ],
};

export default bab;
