import type { Bab } from '../tipe.ts';

const bab: Bab = {
  slug: 'banyak-agent',
  nomor: 15,
  judul: 'Bekerja dengan banyak agent: bagi, lalu satukan',
  ringkas: 'Cara memecah pekerjaan besar ke beberapa agent, dan kapan satu saja sudah cukup.',
  menitBaca: 4,
  isi: [
    // Badan utama: harus utuh tanpa bagian rincian di bawah.
    {
      jenis: 'paragraf',
      teks: 'Satu pel dipakai untuk seluruh rumah, jadi lumpur teras ikut ke kasur. Satu agent yang diberi banyak urusan sekaligus juga bisa begitu: bahan urusan satu mengganggu yang lain. Bagi per ruang, dan ketiganya bisa jalan bareng.',
    },
    {
      jenis: 'istilah',
      kata: 'Paralel',
      arti: 'Beberapa agent mengerjakan bagian yang berbeda pada waktu yang sama, seperti tiga pel tadi. Cocok kalau bagiannya tidak saling menunggu.',
    },
    { jenis: 'subjudul', teks: 'Kalau harus bergiliran' },
    { jenis: 'adegan', nama: 'banyak-agent-batik' },
    {
      jenis: 'paragraf',
      teks: 'Kain baru bisa dicelup setelah polanya jadi. Tiap agent memakai hasil agent sebelumnya. Cek sebelum mengoper, karena kelopak yang kurang di awal akan tetap kurang di akhir.',
    },
    {
      jenis: 'istilah',
      kata: 'Pipeline',
      arti: 'Beberapa agent bekerja bergiliran, dan hasil yang satu menjadi bahan yang berikutnya, seperti kain tadi. Kadang disebut prompt chaining atau sequential.',
    },
    { jenis: 'subjudul', teks: 'Tanya tiga, lalu cek' },
    { jenis: 'adegan', nama: 'banyak-agent-stasiun' },
    {
      jenis: 'paragraf',
      teks: 'Jawaban yang berbeda menunjukkan bagian yang perlu dicek. Yang memastikan tetap tiketnya. Untuk soal selera, seperti nama warung, bandingkan alasan tiap jawaban.',
    },
    {
      jenis: 'istilah',
      kata: 'Voting',
      arti: 'Memberi soal yang sama ke beberapa agent, lalu membandingkan jawabannya, seperti tiga pengeras suara tadi.',
    },
    {
      jenis: 'catatan',
      teks: 'Beberapa agent yang sepakat belum tentu benar, karena kesalahannya bisa sama. Untuk uang, kesehatan, dan jadwal, cek ke sumbernya.',
    },
    { jenis: 'subjudul', teks: 'Pesan tugas yang lengkap' },
    {
      jenis: 'paragraf',
      teks: 'Dua agent membuat satu gapura. Mereka tidak saling melihat. Yang mereka tahu hanya pesan darimu.',
    },
    {
      jenis: 'racik',
      judul: 'Lengkapi pesannya, lihat gapuranya',
      gambar: 'banyak-agent-gapura',
      awal: 'Buat gapura kampung.',
      bahan: [
        {
          nama: 'Ukuran',
          isi: 'Tinggi tiang 3 meter.',
          akibat: 'Kedua tiang sama tinggi. Papannya tidak miring lagi.',
        },
        {
          nama: 'Corak',
          isi: 'Coraknya garis miring biru nila.',
          akibat: 'Tiang kiri dan kanan sekarang satu corak.',
        },
        {
          nama: 'Batas tugas',
          isi: 'Agent 1: tiang kiri dan papan. Agent 2: tiang kanan saja.',
          akibat: 'Papannya tinggal satu. Tidak ada yang dikerjakan dua kali.',
        },
      ],
      sisa: 'Tiap agent menebak sendiri. Hasilnya tidak cocok.',
      lengkap: 'Dibuat terpisah, dan pas saat disatukan.',
    },
    {
      jenis: 'paragraf',
      teks: 'Di sini kamu yang membagi dan menyatukan. Di sebagian aplikasi, peran itu bisa dipegang satu agent.',
    },
    {
      jenis: 'istilah',
      kata: 'Orchestrator dan subagent',
      arti: 'Orchestrator adalah agent koordinator: ia membagi pekerjaan, mengirim pesan tugas, lalu menyatukan hasilnya. Agent yang menerima tugas disebut subagent.',
    },
    {
      jenis: 'paragraf',
      teks: 'Tiap subagent punya konteks sendiri, seperti di bab 10, jadi keterangan yang tidak ditulis di pesan bisa tidak sampai.',
    },
    { jenis: 'subjudul', teks: 'Kapan satu agent cukup' },
    {
      jenis: 'pilih',
      judul: 'Ganti pekerjaannya, lihat tiga agentnya',
      gambar: 'banyak-agent-lampu',
      pilihan: [
        {
          nama: 'Terpisah',
          isi: 'Pasang tiga lampu. Kabelnya sendiri-sendiri.',
          akibat: 'Tidak ada yang menunggu. Ketiganya menyala bareng.',
        },
        {
          nama: 'Berantai',
          isi: 'Pasang tiga lampu. Kabelnya menyambung dari lampu sebelumnya.',
          akibat: 'Agent 2 dan 3 menunggu lampu pertama selesai.',
        },
        {
          nama: 'Satu lampu',
          isi: 'Pasang satu lampu.',
          akibat: 'Lampunya satu, tagihannya tetap tiga.',
        },
      ],
    },
    {
      jenis: 'paragraf',
      teks: 'Tiap agent memakai token sendiri, dan hasilnya masih harus disatukan. Mulai dari satu agent, lalu tambah kalau memang ada bagian yang bisa dipisah.',
    },
    {
      jenis: 'daftar',
      butir: [
        'Pekerjaannya pendek: satu agent.',
        'Bagiannya banyak dan tidak saling menunggu: paralel.',
        'Langkahnya tetap, dan tiap hasil perlu dicek: pipeline.',
        'Jawabannya perlu dibandingkan: voting, lalu cek sumbernya.',
      ],
    },
    { jenis: 'subjudul', teks: 'Coba dengan obrolan biasa' },
    {
      jenis: 'paragraf',
      teks: 'Kamu bisa meniru ketiga pola ini tanpa aplikasi khusus. Anggap satu obrolan baru sebagai satu agent, dan kamu koordinatornya.',
    },
    {
      jenis: 'prompt',
      judul: 'Pesan tugas, satu per obrolan',
      isi: `Kamu mengerjakan satu bagian dari pekerjaan besar.

Pekerjaan besarnya: [acara 17-an di RT]
Bagianmu: [lomba anak]
Bukan bagianmu: [konsumsi dan dana]
Yang perlu kamu tahu: [60 anak, lapangan kecil, dana 500 ribu]
Bentuk hasilnya: [tabel: lomba, alat, lama]

Kalau ada yang kurang jelas, tanya dulu.`,
    },
    {
      jenis: 'prompt',
      judul: 'Menyatukan hasilnya',
      isi: `Ini hasil dari [tiga] obrolan untuk [acara 17-an di RT].

[tempel hasil 1]
[tempel hasil 2]
[tempel hasil 3]

Satukan menjadi satu rencana. Tunjukkan bagian yang bertentangan, dobel, atau belum ada yang mengerjakan. Jangan pilih sendiri, tanyakan ke aku.`,
    },

    // Rincian: opsional seluruhnya.
    { jenis: 'subjudul', teks: 'Rincian, kalau perlu' },
    { jenis: 'paragraf', teks: 'Bagian ini boleh dilewati.' },
    {
      jenis: 'rincian',
      judul: 'Seberapa banyak tokennya',
      teks: [
        'Pada 2025, Anthropic menulis bahwa di data mereka satu agent memakai sekitar 4 kali token obrolan biasa. Sistem dengan banyak agent memakai sekitar 15 kali.',
        'Angka itu dari sistem mereka sendiri. Punyamu bisa berbeda.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Aplikasi yang bisa membagi sendiri',
      teks: [
        'Claude Code dan Codex bisa menjalankan subagent, lalu mengumpulkan hasilnya di obrolan utama. Dicek 31 Desember 2026.',
      ],
    },
    {
      jenis: 'rincian',
      judul: 'Dari mana ini diketahui',
      teks: [
        'Ketiga pola dan peran orchestrator dijelaskan di tulisan Anthropic, "Building effective agents". Panduan Google Cloud memuat pola berurutan, paralel, dan koordinator.',
        'Dokumentasi OpenAI menulis bahwa konteks yang terpisah mengurangi gangguan antarurusan. Mereka juga menyarankan mulai dari satu agent.',
        'Anthropic menemukan bahwa pesan tugas yang kurang rinci membuat subagent mengerjakan hal yang sama atau melewatkan sesuatu.',
        'Sebuah penelitian pada 2025 menguji lebih dari 350 model. Di salah satu kumpulan soal, saat dua model sama-sama salah, jawabannya sama pada 60 persen kejadian.',
      ],
    },
    {
      jenis: 'latihan',
      tugas: 'Pecah satu pekerjaanmu ke tiga obrolan, lalu satukan hasilnya.',
      petunjuk: [
        'Pilih pekerjaan yang punya beberapa bagian, misalnya acara keluarga atau jualan kecil.',
        'Tulis tiga bagiannya. Tandai yang harus menunggu bagian lain, dan kerjakan belakangan.',
        'Isi pesan tugas untuk tiap bagian, lalu tempel di obrolan baru masing-masing.',
        'Baca ketiga hasilnya, lalu satukan dengan prompt kedua.',
        'Cek satu angka atau tanggal ke sumbernya, walaupun ketiganya sepakat.',
      ],
      contoh:
        'Arisan keluarga kupecah jadi makanan, permainan, dan undangan. Undangan kukerjakan belakangan, karena menunggu jam makannya. Saat disatukan, ternyata makanan dihitung untuk 30 orang dan permainan untuk 20. Di pesan kedua aku lupa menulis jumlah tamunya.',
    },
  ],
};

export default bab;
