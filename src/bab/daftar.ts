export type InfoBab = {
  slug: string;
  nomor: number;
  judul: string;
  ringkas: string;
  /** Warna bab dari depan.html, untuk aksen garis atau tanda visual. */
  warna: string;
  /** Turunan warna yang cukup gelap agar teks tetap terbaca di atas putih (kontras >= 4.8:1). */
  warnaTeks: string;
};

export const daftarBab: InfoBab[] = [
  {
    slug: 'ai-itu-apa',
    nomor: 1,
    judul: 'AI itu apa',
    ringkas: 'Apa yang bisa ia bantu, dan apa yang tetap jadi keputusanmu.',
    warna: '#f0479b',
    warnaTeks: '#c23f85',
  },
  {
    slug: 'cara-menyuruh-ai',
    nomor: 2,
    judul: 'Cara menyuruh AI',
    ringkas: 'Menulis perintah yang jelas supaya hasilnya tidak meleset.',
    warna: '#f58a07',
    warnaTeks: '#a4621b',
  },
  {
    slug: 'workflow-dasar',
    nomor: 3,
    judul: 'Workflow dasar',
    ringkas: 'Rencanakan, kerjakan, periksa, perbaiki, lalu putar lagi.',
    warna: '#1fa855',
    warnaTeks: '#21814d',
  },
  {
    slug: 'edit-video',
    nomor: 4,
    judul: 'Praktik edit video',
    ringkas: 'Dari naskah dan potongan gambar sampai video yang siap ditonton.',
    warna: '#e8382c',
    warnaTeks: '#d3362e',
  },
  {
    slug: 'web-sederhana',
    nomor: 5,
    judul: 'Praktik membuat web sederhana',
    ringkas: 'Dari catatan ide sampai halaman yang bisa dibuka orang lain.',
    warna: '#2f6bff',
    warnaTeks: '#2e67f3',
  },
  {
    slug: 'hubungkan-aplikasi',
    nomor: 6,
    judul: 'Menghubungkan AI ke aplikasi lain',
    ringkas:
      'Misalnya, AI membaca grup chat yang kamu izinkan. Pesan baru terkirim setelah kamu setujui.',
    warna: '#0aa3a8',
    warnaTeks: '#127e88',
  },
  {
    slug: 'kalau-ai-salah',
    nomor: 7,
    judul: 'Kalau AI salah',
    ringkas: 'Mengenali jawaban yang melenceng, lalu menariknya kembali.',
    warna: '#8a4dff',
    warnaTeks: '#864bf7',
  },
];

export function cariInfoBab(slug: string): InfoBab | undefined {
  return daftarBab.find((b) => b.slug === slug);
}
