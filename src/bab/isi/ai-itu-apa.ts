import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'ai-itu-apa',
  nomor: 1,
  judul: 'AI itu apa',
  ringkas: 'Kenali beda chatbot, model, dan agent, dan kenapa jawaban yang terdengar yakin tetap perlu dicek.',
  menitBaca: 5,
  isi: [
    {
      jenis: 'paragraf',
      teks: 'Mungkin kamu sudah pernah mengobrol dengan chatbot. Kamu mengetik pertanyaan, lalu muncul jawaban yang rapi. Rasanya seperti berkirim pesan dengan orang yang tahu segalanya. Kenyataannya lain, dan memahami bedanya membuatmu lebih pandai memakainya.',
    },
    {
      jenis: 'paragraf',
      teks: 'AI yang dibahas di panduan ini adalah program yang bisa membaca tulisanmu dan membuat tulisan balasan. Banyak juga yang bisa melihat gambar, mendengar suara, atau membuat gambar. Ia belajar dari contoh dalam jumlah yang sangat besar. Dari situ ia menebak kelanjutan yang paling masuk akal untuk permintaanmu.',
    },
    { jenis: 'subjudul', teks: 'Tiga kata yang sering tertukar' },
    {
      jenis: 'istilah',
      kata: 'Model',
      arti: 'Otak di balik layar. Model adalah hasil latihan yang mengolah permintaanmu dan menyusun jawabannya. Ada model yang lebih pintar, ada yang lebih cepat tapi lebih sering keliru.',
    },
    {
      jenis: 'istilah',
      kata: 'Chatbot',
      arti: 'Aplikasi tempat kamu mengobrol dengan model. Di situ ada kotak ketik, riwayat obrolan, dan tombol lampirkan file. Satu chatbot bisa menyediakan beberapa pilihan model.',
    },
    {
      jenis: 'istilah',
      kata: 'Agent',
      arti: 'AI yang diberi alat sehingga bisa mengerjakan beberapa langkah sendiri. Contohnya mencari di internet, membuka file, mengubahnya, lalu mengecek hasilnya.',
    },
    {
      jenis: 'paragraf',
      teks: 'Bayangkan sebuah warung makan. Model itu juru masaknya. Chatbot itu meja tempat kamu memesan. Agent itu juru masak yang juga boleh pergi belanja, menyalakan kompor, dan mengantar makanan. Makin banyak yang boleh ia lakukan, makin banyak pula yang perlu kamu awasi.',
    },
    {
      jenis: 'paragraf',
      teks: 'Batas antara chatbot dan agent makin kabur. Banyak chatbot sekarang bisa mencari di internet atau mengolah file. Jadi tanyakan saja satu hal saat memakai alat apa pun: apakah ia hanya menjawab, atau bisa mengubah sesuatu? Kalau bisa mengubah, mengirim, atau menghapus, baca dulu sebelum kamu menyetujuinya.',
    },
    { jenis: 'subjudul', teks: 'Yang bisa ia bantu' },
    {
      jenis: 'daftar',
      butir: [
        'Menulis draf pertama: surat, pesan, pengumuman, naskah.',
        'Menjelaskan hal rumit dengan bahasa yang lebih mudah.',
        'Merapikan catatan yang berantakan jadi daftar atau tabel.',
        'Memberi ide saat kamu bingung mau mulai dari mana.',
        'Membantu membuat hal teknis, misalnya rumus tabel atau halaman web sederhana.',
      ],
    },
    { jenis: 'subjudul', teks: 'Ia bisa salah dengan nada yakin' },
    {
      jenis: 'paragraf',
      teks: 'Ini hal terpenting di bab ini. AI bisa memberi jawaban yang salah dengan kalimat yang sama rapinya seperti saat ia benar. Ia bisa mengarang judul buku, nama orang, angka, atau langkah di sebuah aplikasi. Nadanya tidak berubah, jadi kamu tidak bisa menilai dari gaya bicaranya.',
    },
    {
      jenis: 'istilah',
      kata: 'Halusinasi',
      arti: 'Sebutan untuk jawaban AI yang dikarang tapi disampaikan seolah fakta.',
    },
    {
      jenis: 'paragraf',
      teks: 'Ada sebab lain juga. AI tidak otomatis tahu kejadian terbaru, kecuali ia sedang mencari di internet. Ia juga tidak tahu isi kepalamu, keadaan rumahmu, atau aturan di tempat kerjamu kalau tidak kamu ceritakan.',
    },
    { jenis: 'subjudul', teks: 'Siapa yang memutuskan' },
    {
      jenis: 'paragraf',
      teks: 'Anggap AI seperti layang-layang. Ia bisa terbang tinggi, tapi kamu yang pegang benangnya. Kamu yang menentukan mau dibawa ke mana, dan kamu juga yang memutuskan apakah hasilnya layak dipakai. Kalau sebuah pesan terkirim atas namamu, tanggung jawabnya tetap di kamu.',
    },
    {
      jenis: 'paragraf',
      teks: 'Di panduan ini kamu akan sering bertemu putaran yang sama: kamu menyuruh, AI mengerjakan, kamu memeriksa, lalu minta perbaikan.',
    },
    {
      jenis: 'istilah',
      kata: 'Prompt',
      arti: 'Perintah atau pertanyaan yang kamu ketik ke AI.',
    },
    {
      jenis: 'prompt',
      judul: 'Minta AI jujur soal keyakinannya',
      isi: `Jelaskan [topik] untuk orang yang baru pertama kali mendengarnya. Pakai bahasa sehari-hari dan maksimal 200 kata.
Setelah itu, buat daftar terpisah berisi bagian yang kurang kamu yakini dan sebaiknya aku cek di sumber lain.`,
    },
    {
      jenis: 'catatan',
      teks: 'Daftar keraguan dari AI hanya petunjuk awal. Bagian yang tidak ia tandai pun masih bisa salah.',
    },
    { jenis: 'subjudul', teks: 'Coba bayangkan tiga situasi' },
    {
      jenis: 'paragraf',
      teks: 'Supaya bedanya terasa, lihat satu urusan yang sama: mencari resep untuk tamu besok.',
    },
    {
      jenis: 'daftar',
      butir: [
        'Kamu bertanya "masak apa untuk enam tamu?" lalu membaca jawabannya. Kamu sedang memakai chatbot sebagai teman diskusi.',
        'AI mencari resep di internet, membandingkannya, lalu menyusun daftar belanja dalam satu file. Ia bekerja sebagai agent, dan hasilnya perlu kamu buka serta cek.',
        'AI juga diberi akses ke akun belanja dan bisa memesan bahan. Di titik ini kesalahan sudah berharga uang, jadi pesanan harus menunggu persetujuanmu.',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Tugasnya mirip, tapi akibat kalau keliru makin besar. Untuk percobaan pertamamu, cukup yang paling atas. Tanya, baca, lalu nilai sendiri. Tidak ada yang rusak kalau jawabannya aneh.',
    },
    { jenis: 'subjudul', teks: 'Cara mulai hari ini' },
    {
      jenis: 'paragraf',
      teks: 'Buka chatbot yang kamu punya. Ketik seperti bicara ke orang, dengan bahasa Indonesia biasa. Kalau jawabannya terlalu rumit, balas "jelaskan lebih sederhana" atau "beri contoh". Kamu boleh bertanya ulang sebanyak yang kamu perlu, sampai benar-benar paham. Hindari dulu memasukkan data pribadi. Daftarnya ada di bab terakhir.',
    },
    { jenis: 'subjudul', teks: 'Salah paham yang sering muncul' },
    {
      jenis: 'daftar',
      butir: [
        '"AI pasti tahu." Ia sering tahu banyak, tapi bisa keliru pada hal kecil yang penting, seperti jam buka sebuah toko.',
        '"AI ingat semua ceritaku." Belum tentu. Obrolan baru sering mulai dari kosong. Sebagian aplikasi punya fitur ingatan, jadi cek pengaturannya.',
        '"AI mengerti perasaanku." Ia bisa menulis kalimat yang terdengar peduli. Itu tidak berarti ia mengalami apa yang kamu alami.',
        '"Kalau sudah pakai AI, aku tidak perlu paham apa-apa." Makin kamu paham urusanmu, makin gampang kamu menangkap jawaban yang ngawur.',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Sikap yang pas mirip saat menerima saran dari kenalan baru yang banyak bicara. Dengarkan, ambil yang berguna, dan cek yang penting sebelum bertindak.',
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
