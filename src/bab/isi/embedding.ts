import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'embedding',
  nomor: 11,
  judul: 'Embedding',
  ringkas: 'Bagaimana komputer tahu dua hal mirip, walaupun kata-katanya berbeda.',
  menitBaca: 4,
  isi: [
    // Badan utama: harus utuh tanpa bagian teknis di bawah.
    {
      jenis: 'paragraf',
      teks: 'Kamu mencari "HP lama", padahal kardusnya bertulisan "ponsel bekas". Buatmu itu barang yang sama. Pencarian yang hanya mencocokkan huruf tidak akan menemukannya.',
    },
    { jenis: 'subjudul', teks: 'Makna diubah menjadi angka' },
    {
      jenis: 'geser',
      judul: 'Beri angka, lalu lihat siapa bertetangga',
      gambar: 'embedding-angka',
      kendali: 'Banyaknya angka untuk tiap makanan',
      ujung: ['Tanpa angka', 'Dua angka'],
      tahap: [
        {
          perintah: 'Soto, bakso, kerupuk, es teh, donat.',
          akibat: 'Semua menumpuk. Komputer belum tahu mana yang mirip.',
        },
        {
          perintah: 'Manis: soto -4, bakso -3, kerupuk -4, es teh 3, donat 4.',
          akibat: 'Yang manis ke kanan. Tapi soto masih menumpuk dengan kerupuk.',
        },
        {
          perintah: 'Manis dan cair: soto (-4, 3), bakso (-3, 4), kerupuk (-4, -3), es teh (3, 4), donat (4, -3).',
          akibat: 'Yang cair naik. Soto kini bertetangga dengan bakso.',
        },
      ],
    },
    {
      jenis: 'istilah',
      kata: 'Embedding',
      arti: 'Deretan angka yang mewakili makna sebuah kata, kalimat, atau gambar. Kalau maknanya mirip, angkanya mirip, jadi letaknya berdekatan.',
    },
    {
      jenis: 'paragraf',
      teks: 'Angka makanan tadi hanya contoh karangan. Embedding sungguhan memakai ratusan sampai ribuan angka, dan AI menentukannya sendiri dari latihan. Peta dua arah hanya penyederhanaan supaya bisa digambar.',
    },
    { jenis: 'subjudul', teks: 'Kata sama, letaknya bisa beda' },
    {
      jenis: 'pilih',
      judul: 'Taruh "bebek" di peta',
      gambar: 'embedding-bebek',
      pilihan: [
        {
          nama: 'Digoreng',
          isi: 'Masak bebek goreng.',
          akibat: 'Mendarat di dekat resep ayam goreng.',
        },
        {
          nama: 'Mogok',
          isi: 'Motor bebek mogok.',
          akibat: 'Katanya sama, tapi mendarat di dekat servis motor.',
        },
        {
          nama: 'Di kandang',
          isi: 'Bebek di kandang belum diberi makan.',
          akibat: 'Sekarang tetangganya ayam yang sedang diberi makan.',
        },
        {
          nama: 'Itik',
          isi: 'Itik di kandang belum diberi makan.',
          akibat: 'Katanya beda, tapi mendarat tepat di sebelah bebek tadi.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Yang diberi letak di sini adalah satu kalimat utuh. Karena itu, menulis "motor bebek mogok" memberi petunjuk lebih banyak daripada "bebek" saja.',
    },
    { jenis: 'subjudul', teks: 'Mencari tetangga terdekat' },
    { jenis: 'adegan', nama: 'embedding-cari' },
    {
      jenis: 'paragraf',
      teks: 'Pertanyaanmu ikut diberi letak, lalu dicari catatan yang paling dekat. "Susah tidur" bisa menemukan catatan "insomnia" walaupun tidak ada kata yang sama.',
    },
    {
      jenis: 'daftar',
      butir: [
        'Pencarian: hasilnya diurutkan dari yang maknanya paling dekat.',
        'Rekomendasi: video yang sering ditonton orang yang sama diletakkan berdekatan, lalu tetangganya disarankan.',
        'Pengelompokan: ratusan komentar dikumpulkan menurut maksudnya, tanpa menyiapkan kata kunci.',
      ],
    },
    { jenis: 'subjudul', teks: 'Dekat belum tentu benar' },
    { jenis: 'adegan', nama: 'embedding-tutup' },
    {
      jenis: 'paragraf',
      teks: '"Toko buka hari Minggu" dan "toko tutup hari Minggu" sama-sama soal toko dan hari Minggu. Letaknya bisa sangat dekat, padahal artinya berlawanan.',
    },
    {
      jenis: 'catatan',
      teks: 'Hasil teratas adalah yang paling mirip, belum tentu yang benar. Buka dan baca isinya dulu, terutama kalau ada kata "tidak", "tanpa", atau "kecuali".',
    },
    {
      jenis: 'prompt',
      judul: 'Kalau pencariannya hanya mencocokkan kata',
      isi: `Aku mencari [hal yang dicari] di [catatan, email, atau file], tapi tidak ketemu. Beri sepuluh kata atau sebutan lain yang mungkin dipakai untuk hal yang sama. Sertakan singkatan, istilah resmi, dan bahasa sehari-hari.`,
    },
    {
      jenis: 'paragraf',
      teks: 'Catatan yang ditemukan juga bisa diberikan ke AI sebagai bacaan sebelum ia menjawab. Itu isi bab berikutnya, RAG.',
    },

    // Bagian teknis: opsional seluruhnya.
    { jenis: 'subjudul', teks: 'Hitungannya, kalau penasaran' },
    {
      jenis: 'paragraf',
      teks: 'Bagian ini boleh dilewati.',
    },
    {
      jenis: 'rincian',
      judul: 'Vektor dan dimensi',
      teks: [
        'Vektor adalah deretan angka yang urutannya tetap. Vektor soto tadi [-4, 3]: pertama manis, kedua cair. Minus berarti kebalikannya.',
        'Banyaknya angka disebut dimensi. Soto tadi punya dua. Model sungguhan punya misalnya 768, 1.536, atau 3.072.',
        'Di sana, satu angka jarang punya arti sejelas "manis".',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Menghitung kemiripan dengan cosine similarity',
      teks: [
        'Cosine similarity membandingkan arah dua vektor. Nilainya dari -1 (berlawanan arah) sampai 1 (searah).',
        'Soto [-4, 3] dan bakso [-3, 4]. Kalikan angka yang sejajar, lalu jumlahkan: (-4 × -3) + (3 × 4) = 24.',
        'Panjang tiap vektor: akar dari (4 × 4 + 3 × 3) = 5. Keduanya sama-sama 5. Jadi 24 ÷ (5 × 5) = 0,96. Sangat mirip.',
        'Soto dan donat [4, -3]: (-4 × 4) + (3 × -3) = -25. Lalu -25 ÷ 25 = -1. Arahnya berlawanan.',
        'Jangan membandingkan nilai dari dua model yang berbeda.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Bedanya dengan nomor token',
      teks: [
        'Di bab 9, tiap keping teks punya nomor. Itu seperti nomor absen: 7 dan 8 tidak berarti mirip.',
        'Embedding seperti alamat: yang angkanya berdekatan memang bertetangga. Di dalam AI, nomor token dipakai untuk mengambil deretan angkanya.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Contohnya sudah dicoba',
      teks: [
        'Kalimat di bab ini diuji dengan satu model terbuka yang memakai 768 angka. Di model lain, nilainya bisa berbeda.',
        '"Masak bebek goreng" dan "resep ayam goreng" bernilai 0,93. "Masak bebek goreng" dan "motor bebek mogok" hanya 0,16, walaupun sama-sama memuat "bebek".',
        '"Toko buka hari Minggu" dan "toko tutup hari Minggu" bernilai 0,84. Dengan "warung melayani tiap hari", yang sebenarnya menjawab, hanya 0,30.',
      ],
    },
    {
      jenis: 'prompt',
      judul: 'Kode Python untuk menghitungnya',
      isi: `def kali(a, b):
    return sum(x * y
        for x, y in zip(a, b))

def mirip(a, b):
    p = kali(a, a) * kali(b, b)
    return kali(a, b) / p ** 0.5

soto = [-4, 3]
bakso = [-3, 4]
donat = [4, -3]

print(mirip(soto, bakso))  # 0.96
print(mirip(soto, donat))  # -1.0`,
    },
    {
      jenis: 'latihan',
      tugas: 'Uji satu kotak pencarian di ponselmu: ia mencocokkan kata atau makna?',
      petunjuk: [
        'Pilih satu catatan, email, atau foto yang kamu tahu ada di sana.',
        'Cari dengan kata yang tertulis di dalamnya. Pastikan ketemu.',
        'Cari lagi dengan sebutan lain yang tidak tertulis di sana.',
        'Kalau tidak ketemu, pakai perintah "Kalau pencariannya hanya mencocokkan kata".',
      ],
      contoh:
        'Catatanku berjudul "servis motor". Kucari "servis", ketemu. Kucari "bengkel", kosong. Jadi pencarian di aplikasi ini mencocokkan kata. Sekarang aku menambahkan kata "bengkel" di catatan itu.',
    },
  ],
};

export default bab;
