export type PathIkon = {
  className: string;
  d: string;
};

export type DataBab = {
  id: string;
  warna: string;
  judul: string;
  deskripsi: string;
  ikon: PathIkon[];
};

export const DAFTAR_BAB: DataBab[] = [
  {
    id: 'ai-itu-apa',
    warna: '#f0479b',
    judul: 'AI itu apa',
    deskripsi: 'Apa yang bisa ia bantu, dan apa yang tetap jadi keputusanmu.',
    ikon: [
      { className: 'w', d: 'M48 8 84 40 48 88Z' },
      { className: 't', d: 'M48 0V96M12 40Q48 22 84 40M48 8 12 40 48 88' },
    ],
  },
  {
    id: 'cara-menyuruh-ai',
    warna: '#f58a07',
    judul: 'Cara menyuruh AI',
    deskripsi: 'Menulis perintah yang jelas supaya hasilnya tidak meleset.',
    ikon: [
      { className: 't', d: 'M48 0V96' },
      { className: 'w', d: 'M24 18 68 10 78 70 34 78Z' },
      { className: 'p', d: 'M36 31 62 26M38 44 64 39M40 57 54 54' },
    ],
  },
  {
    id: 'workflow-dasar',
    warna: '#1fa855',
    judul: 'Workflow dasar',
    deskripsi: 'Rencanakan, kerjakan, periksa, perbaiki, lalu putar lagi.',
    ikon: [
      { className: 't', d: 'M48 0V14M48 82V96' },
      { className: 'putaran', d: 'M74.300 40.400A28 28 0 1 1 45.600 22.100' },
      { className: 'w', d: 'M45 6 68 21 47 38Z' },
    ],
  },
  {
    id: 'praktik-edit-video',
    warna: '#e8382c',
    judul: 'Praktik edit video',
    deskripsi: 'Dari naskah dan potongan gambar sampai video yang siap ditonton.',
    ikon: [
      { className: 't', d: 'M48 0V96' },
      { className: 'w', d: 'M48 2 76 24 48 54 20 24Z' },
      { className: 'k', d: 'M42 16 58 25.500 42 35Z' },
      { className: 'w', d: 'M26 60H70V92H26Z' },
      { className: 'm', d: 'M35 64H61V74H35ZM35 78H61V88H35Z' },
      { className: 'lubang', d: 'M30.500 62V92M65.500 62V92' },
    ],
  },
  {
    id: 'praktik-web-sederhana',
    warna: '#2f6bff',
    judul: 'Praktik membuat web sederhana',
    deskripsi: 'Dari catatan ide sampai halaman yang bisa dibuka orang lain.',
    ikon: [
      { className: 't', d: 'M48 0V96' },
      { className: 'w', d: 'M12 14 88 22 82 78 6 70Z' },
      { className: 'k', d: 'M12 29 81 36 77 71 9 64Z' },
      { className: 'm', d: 'M18 36 42 38 40 60 16 58Z' },
      { className: 't', d: 'M51 43 71 45M50 53 62 54' },
    ],
  },
  {
    id: 'menghubungkan-ai',
    warna: '#0aa3a8',
    judul: 'Menghubungkan AI ke aplikasi lain',
    deskripsi:
      'Misalnya, AI membaca grup chat yang kamu izinkan. Pesan baru terkirim setelah kamu setujui.',
    ikon: [
      { className: 't', d: 'M48 0V96' },
      { className: 'w', d: 'M48 2 74 22 48 48 22 22Z' },
      { className: 'p', d: 'M48 2V48M22 22Q48 12 74 22' },
      { className: 'w', d: 'M16 58H80V84H36L24 95V84H16Z' },
      { className: 'p', d: 'M28 67H66M28 75H50' },
    ],
  },
  {
    id: 'kalau-ai-salah',
    warna: '#8a4dff',
    judul: 'Kalau AI salah',
    deskripsi: 'Mengenali jawaban yang melenceng, lalu menariknya kembali.',
    ikon: [
      { className: 't', d: 'M48 0C54 12 40 18 46 32M46 32 40 40M46 32 48 42' },
      { className: 'w', d: 'M84 36 86 72 42 88 50 50Z' },
      { className: 'p', d: 'M84 36 42 88M50 50Q74 52 86 72' },
      { className: 't', d: 'M42 88C30 92 30 76 20 82S14 94 6 88' },
    ],
  },
];
