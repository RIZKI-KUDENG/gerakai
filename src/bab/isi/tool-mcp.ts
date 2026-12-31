import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'tool-mcp',
  nomor: 13,
  judul: 'Tool dan MCP: alat kerja untuk AI',
  ringkas: 'Cara AI mengecek cuaca atau mengisi kalender, padahal ia hanya menulis.',
  menitBaca: 4,
  isi: [
    // Badan utama: harus utuh tanpa bagian istilah tambahan di bawah.
    {
      jenis: 'paragraf',
      teks: 'Kamu menjemur kerupuk, lalu bertanya apakah nanti hujan. Model bahasa hanya menulis. Ia tidak bisa melihat langit, jadi tanpa alat, "cerah" cuma tebakan.',
    },
    { jenis: 'subjudul', teks: 'Siapa mengerjakan apa' },
    {
      jenis: 'geser',
      judul: 'Geser, lalu ikuti keranjangnya',
      gambar: 'tool-mcp-keranjang',
      kendali: 'Perjalanan pertanyaanmu',
      ujung: ['Tanya', 'Jawab'],
      tahap: [
        {
          perintah: 'Kamu: "Nanti hujan, tidak?"',
          akibat: 'Pensil itu modelnya. Dari dalam, langit tidak kelihatan.',
        },
        {
          perintah: 'Model menulis: "Pakai teropong. Lihat langit sore ini."',
          akibat: 'Ini baru permintaan. Belum ada yang dicek.',
        },
        {
          perintah: 'Aplikasi mengarahkan teropong ke langit.',
          akibat: 'Aplikasi yang memakai alatnya. Modelnya menunggu di atas.',
        },
        {
          perintah: 'Hasil teropong: hujan jam 3 sore.',
          akibat: 'Hasilnya naik, lalu dibaca model.',
        },
        {
          perintah: 'Model menulis: "Hujan jam 3 sore. Angkat kerupuknya sebelum itu."',
          akibat: 'Baru sekarang ia menjawab, dari hasil teropong.',
        },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Tool',
      arti: 'Program yang disediakan aplikasi untuk membantu model, seperti teropong tadi. Model meminta, aplikasi menjalankan. Permintaannya, si kertas kuning, disebut tool call atau function calling.',
    },
    { jenis: 'subjudul', teks: 'AI memilih dari labelnya' },
    {
      jenis: 'paragraf',
      teks: 'Kancing bajumu lepas. Kaleng di tengah berisi jarum dan benang, tapi AI hanya bisa membaca labelnya.',
    },
    {
      jenis: 'pilih',
      judul: 'Ganti label kaleng tengah, lihat kancingnya',
      gambar: 'tool-mcp-kaleng',
      pilihan: [
        {
          nama: 'Alat',
          isi: 'Keterangan: alat.',
          akibat: 'Dua kaleng berlabel sama. AI membuka yang isinya palu.',
        },
        {
          nama: 'Biskuit',
          isi: 'Keterangan: kaleng biskuit.',
          akibat: 'AI melewatinya, padahal yang dicari ada di sana.',
        },
        {
          nama: 'Benang',
          isi: 'Keterangan: jarum dan benang. Untuk menjahit baju. Jangan dipakai untuk kertas.',
          akibat: 'Kaleng yang tepat terbuka. Kancingnya terpasang.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Model memilih tool dari nama dan keterangannya, tanpa melihat isi programnya. Keterangan yang jelas menyebut gunanya, kapan dipakai, dan kapan jangan.',
    },
    { jenis: 'subjudul', teks: 'Satu tool, banyak aplikasi' },
    { jenis: 'adegan', nama: 'tool-mcp-obeng' },
    {
      jenis: 'paragraf',
      teks: 'Gagang kuning itu aplikasi AI, mata obengnya tool. Tanpa ukuran bersama, tiap pasangan butuh sambungan khusus. Setelah ukurannya sama, satu tool bisa dipakai di banyak aplikasi.',
    },
    {
      jenis: 'istilah',
      kata: 'MCP',
      arti: 'Aturan bersama untuk menyambungkan aplikasi AI dengan tool dan data, seperti ukuran segi enam tadi. Singkatan dari Model Context Protocol. Penyedia toolnya, seperti kotak mata obeng, disebut server MCP.',
    },
    { jenis: 'subjudul', teks: 'Membaca, mengubah, mengirim' },
    { jenis: 'adegan', nama: 'tool-mcp-papan' },
    {
      jenis: 'paragraf',
      teks: 'Tool yang membaca tidak mengubah apa pun, tapi yang dibaca bisa rahasia. Yang mengubah kadang masih bisa dibetulkan. Yang mengirim sulit ditarik, jadi cek isinya sebelum kamu setuju.',
    },
    {
      jenis: 'catatan',
      teks: 'Hasil tool ikut dibaca model, termasuk suruhan titipan di dalamnya. Pasang tool hanya dari pembuat yang jelas. Cara mengatur izin dan mengenali titipan ada di bab 6.',
    },
    { jenis: 'subjudul', teks: 'Kapan perlu tool' },
    {
      jenis: 'daftar',
      butir: [
        'Mengecek yang baru: cuaca, harga, atau jadwal hari ini.',
        'Menghitung yang panjang: serahkan ke kalkulator.',
        'Mengerjakan sesuatu: menambah acara atau mengirim pesan.',
        'Merapikan teks yang sudah kamu tempel: tidak perlu tool.',
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Tool juga bisa gagal, misalnya saat layanannya mati. Minta AI mengatakannya, jangan menebak.',
    },
    { jenis: 'subjudul', teks: 'Rancang kartu toolmu' },
    {
      jenis: 'prompt',
      judul: 'Uji kartu tool',
      isi: `Ini baru rancangan tool.
Nama: [cek_stok_warung]
Gunanya: [satu kalimat]
Pakai saat: [contoh]
Jangan pakai saat: [contoh]
Yang harus diisi: [nama barang]
Hasilnya: [sisa dan tanggalnya]
Kalau gagal: [bilang apa]

Tulis tiga pertanyaan yang cocok, tiga yang mirip tapi tidak cocok, dan bagian yang masih kabur.`,
    },

    // Istilah tambahan: opsional seluruhnya.
    { jenis: 'subjudul', teks: 'Istilah lain, kalau penasaran' },
    { jenis: 'paragraf', teks: 'Bagian ini boleh dilewati.' },
    {
      jenis: 'rincian',
      judul: 'Host, client, dan server',
      teks: [
        'Host adalah aplikasi AI yang kamu pakai. Di gambar obeng, itu gagangnya.',
        'Client adalah bagian di dalam host yang memegang sambungan ke satu server. Di gambar, itu lubang di ujung gagang.',
        'Server adalah kotaknya. Satu server bisa berisi beberapa tool, dan bisa berjalan di komputermu atau di internet.',
        'Di Claude, server MCP muncul sebagai Connectors. Aplikasi juga bisa punya tool bawaan tanpa MCP.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Kenapa tidak dipasang semua',
      teks: [
        'Keterangan tiap tool ikut dibaca model, jadi memakan tempat di konteks. Untuk Gemini, Google menyarankan paling banyak 10 sampai 20 tool aktif.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Menurut dokumentasi Anthropic, model tidak menjalankan apa pun sendiri, dan keterangan tool paling menentukan hasilnya.',
        'OpenAI menyarankan satu uji: bisakah anak magang memakai tool itu hanya dari keterangannya?',
        'MCP diperkenalkan Anthropic pada 2024 dan aturannya terbuka. Versi terbaru saat ini ditulis: 28 Juli 2026.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Rancang satu kartu tool untuk urusan di rumahmu, lalu uji keterangannya.',
      petunjuk: [
        'Pilih satu pekerjaan kecil, misalnya mengecek stok warung.',
        'Isi kartu di atas. Tambahkan jenisnya: membaca, mengubah, atau mengirim.',
        'Tunjukkan ke orang rumah. Tanya kapan tool itu dipakai. Kalau ia ragu, perjelas.',
        'Tempel ke AI. Belum ada tool yang terpasang.',
      ],
      contoh:
        'Nama: cek_stok_warung. Gunanya: melihat sisa barang di buku stok. Jangan dipakai untuk harga. Jenisnya: membaca. Kakakku bertanya, "Ini sisa hari ini atau kemarin?" Jadi kutambahkan: hasilnya menyebut tanggal catatan terakhir.',
    },
  ],
};

export default bab;
