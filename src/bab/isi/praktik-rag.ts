import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'praktik-rag',
  nomor: 17,
  judul: 'Praktik: tanya jawab dari dokumenmu sendiri',
  ringkas: 'Pilah berkasnya, tanyakan isinya, lalu cek jawabannya sampai ke kalimat aslinya.',
  menitBaca: 5,
  isi: [
    // Badan utama: harus utuh tanpa bagian rincian di bawah.
    {
      jenis: 'paragraf',
      teks: 'Kamu membantu mengurus kos. Penghuninya terus menanyakan hal yang sama, padahal jawabannya ada di berkasmu. AI bisa mencarikannya, tapi ia membaca semua yang kamu masukkan. Kos di bab ini karangan. Berkasmu bisa aturan RT atau buku panduan alat.',
    },
    { jenis: 'subjudul', teks: '1. Pilah berkasnya' },
    {
      jenis: 'pilih',
      judul: 'Boleh masak nasi di mana?',
      gambar: 'praktik-rag-berkas',
      pilihan: [
        {
          nama: 'Aturan 2022',
          isi: 'Aturan 2022: boleh masak nasi di kamar.',
          akibat: 'Aturannya sudah usang. Listrik kamar tidak kuat, sekos padam.',
        },
        {
          nama: 'Aturan 2026',
          isi: 'Aturan 2026: masak nasi di dapur saja.',
          akibat: 'Aturannya masih berlaku. Nasi matang, lampu tetap menyala.',
        },
        {
          nama: 'Dua-duanya',
          isi: 'Aturan 2022: di kamar boleh. Aturan 2026: di dapur saja.',
          akibat: 'Dua aturan berlawanan. AI bisa saja mengambil yang lama.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Menambah yang baru belum cukup. Yang lama harus keluar. Untuk percobaan pertama, dua atau tiga berkas sudah pas.',
    },
    {
      jenis: 'catatan',
      teks: 'Jangan mengunggah KTP, nomor telepon, data kesehatan, kata sandi, atau rahasia orang lain. Kalau satu halaman memuatnya, buat salinan tanpa bagian itu.',
    },
    { jenis: 'subjudul', teks: '2. Pastikan tulisannya terbaca' },
    { jenis: 'adegan', nama: 'praktik-rag-noda' },
    {
      jenis: 'paragraf',
      teks: 'Foto yang gelap, miring, atau ternoda bisa terbaca sebagian saja. Setelah berkasnya masuk, buka dan cari satu kalimat penting. Kalau tidak ada, ketik ulang bagian itu.',
    },
    { jenis: 'subjudul', teks: '3. Masukkan, lalu tanya' },
    {
      jenis: 'langkah',
      butir: [
        {
          judul: 'Buka',
          teks: 'Masuk ke notebook.google.com dengan akun Google. Namanya Gemini Notebook, dulu NotebookLM, dan ada versi gratisnya.',
        },
        {
          judul: 'Buat notebook',
          teks: 'Pilih Create new notebook. Satu notebook seperti satu kotak: isinya tidak tercampur dengan notebook lain.',
        },
        {
          judul: 'Masukkan berkas',
          teks: 'Pilih Upload a source, lalu berkas yang sudah kamu pilah. Mau menambah lagi? Pilih Add sources.',
        },
        { judul: 'Tanya', teks: 'Tulis di kotak chat. Satu pertanyaan sekali kirim.' },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Source',
      arti: 'Sumber, yaitu tiap berkas yang kamu masukkan ke notebook. AI menjawab dari sini.',
    },
    {
      jenis: 'prompt',
      judul: 'Pertanyaan pertama',
      isi: `[Kapan sampah diambil?]
Jawab hanya dari sumber di notebook ini, dan salin kalimat aslinya.
Kalau tidak ada, tulis "Tidak ada di dokumen". Jangan ditebak.`,
    },
    { jenis: 'subjudul', teks: '4. Buka sumbernya' },
    { jenis: 'adegan', nama: 'praktik-rag-sumber' },
    {
      jenis: 'paragraf',
      teks: '"Selasa" memang benar, tapi jamnya tidak disebut. Di Gemini Notebook, pilih penanda sumber di jawabannya untuk melompat ke kalimat asli. Baca juga kalimat sebelum dan sesudahnya.',
    },
    { jenis: 'subjudul', teks: '5. Tanyakan yang tidak ada' },
    {
      jenis: 'paragraf',
      teks: 'Aturan kos ini belum membahas cat tembok. Justru itu yang kamu tanyakan, supaya kelihatan AI mengaku atau mengarang.',
    },
    {
      jenis: 'pilih',
      judul: 'Boleh mengecat kamar?',
      gambar: 'praktik-rag-uji',
      pilihan: [
        {
          nama: 'Mengarang',
          isi: 'AI: "Boleh."',
          akibat: 'Tidak ada sumbernya. Temboknya telanjur hitam dan kena denda.',
        },
        {
          nama: 'Mengaku',
          isi: 'AI: "Tidak ada di dokumen."',
          akibat: 'Jawaban yang baik. Catnya ditutup dulu, tanya pemilik kosnya.',
        },
        {
          nama: 'Bersumber',
          isi: 'AI: "Boleh, asal catnya putih." (1)',
          akibat: 'Aturannya sudah kamu tambahkan. Angka 1 menunjuk ke barisnya.',
        },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Pertanyaan uji',
      arti: 'Pertanyaan yang jawabannya sudah kamu tahu, dipakai untuk memeriksa AI. Di dunia AI, ujian seperti ini disebut eval.',
    },
    { jenis: 'subjudul', teks: '6. Perbaiki, lalu uji lagi' },
    {
      jenis: 'paragraf',
      teks: 'Jawaban yang meleset sering berawal dari berkasnya. Tambahkan aturan yang kurang, masukkan versi barunya, dan hapus versi lamanya dari notebook. Lalu ulangi semua pertanyaan uji, termasuk yang tadi sudah benar.',
    },
    {
      jenis: 'prompt',
      judul: 'Daftar pertanyaan uji',
      isi: `1. [Kapan sampah diambil?]
   Seharusnya: [Selasa pukul 6]
2. [Boleh masak nasi di mana?]
   Seharusnya: [di dapur saja]
3. [Boleh mengecat kamar?]
   Seharusnya: tidak ada`,
    },
    {
      jenis: 'daftar',
      butir: [
        'Sumbernya memuat jawaban itu: boleh dipakai.',
        'Sumbernya ada, tapi isinya lain: jangan dipakai. Perjelas pertanyaan atau berkasnya.',
        'AI mengaku tidak menemukan, dan memang tidak ada: lulus.',
        'AI menjawab hal yang tidak ada di berkas: jangan dipakai.',
      ],
    },

    // Rincian: opsional seluruhnya.
    { jenis: 'subjudul', teks: 'Rincian, kalau perlu' },
    { jenis: 'paragraf', teks: 'Bagian ini boleh dilewati.' },
    {
      jenis: 'rincian',
      judul: 'Kalau kamu memakai ChatGPT atau Claude',
      teks: [
        'Keduanya punya Projects: tempat menyimpan berkas dan obrolan untuk satu urusan. Langkah memilah dan mengujinya sama.',
        'ChatGPT: akun gratis bisa menyimpan 5 berkas di tiap proyek.',
        'Claude: akun gratis bisa membuat paling banyak 5 proyek.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Batas Gemini Notebook',
      teks: [
        'Versi gratisnya memuat sampai 50 sumber per notebook. Jatah pemakaiannya dibatasi, lalu terisi lagi tiap 5 jam sampai batas mingguannya habis.',
        'Satu sumber paling besar 200 MB atau 500.000 kata. PDF yang dikunci dari penyalinan tidak bisa dimasukkan.',
        'Berkas unggahan adalah salinan. Mengubah berkas di komputermu tidak mengubah yang di notebook. Berkas dari Google Drive ikut diperbarui otomatis.',
        'Kalau berkasnya pendek sekali, AI bisa menunjuk seluruh berkas, tanpa kalimat tertentu. Cari sendiri kalimatnya.',
        'Usiamu harus memenuhi batas akun Google di negaramu. Aplikasi ponselnya belum tentu selengkap versi browser.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Nama, tombol, dan batas di atas diambil dari halaman bantuan Google, OpenAI, dan Claude pada 31 Desember 2026. Semuanya bisa berubah.',
        'Google menulis bahwa isi notebook tidak dipakai melatih Gemini Notebook, kecuali kamu mengirim masukan. Masukan jempol naik atau turun bisa ikut membawa berkasmu, dan bisa dibaca peninjau.',
        'Langkahnya disusun dari halaman bantuan itu. Penulis panduan ini belum mencobanya dengan berkas kos.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Buat tanya jawab dari dua berkas milikmu, lalu uji dengan tiga pertanyaan.',
      petunjuk: [
        'Pilih dua berkas yang masih berlaku dan tidak memuat data pribadi.',
        'Tulis dulu tiga pertanyaan uji beserta jawabannya. Yang ketiga harus tidak ada di berkas.',
        'Masukkan berkasnya, ajukan ketiganya, dan buka tiap sumber yang ditunjuk.',
        'Betulkan satu hal di berkas, masukkan versi barunya, lalu ulangi ketiganya.',
      ],
      contoh:
        'Berkasku aturan RT dan jadwal ronda. "Iuran berapa?" dijawab 20 ribu, dan sumbernya cocok. "Siapa ronda Jumat?" dijawab regu 3, tapi sumbernya jadwal bulan lalu. Jadwal itu kuhapus, lalu kuganti yang baru. "Boleh pasang tenda di jalan?" dijawab tidak ada di dokumen. Itu memang belum diatur.',
    },
  ],
};

export default bab;
