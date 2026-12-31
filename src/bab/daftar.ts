export type JenjangBab = 'dasar' | 'menengah' | 'lanjut';

export type InfoJenjang = {
  kode: JenjangBab;
  nama: string;
};

/** Urutan dan nama jenjang untuk beranda dan menu navbar. */
export const URUTAN_JENJANG: InfoJenjang[] = [
  { kode: 'dasar', nama: 'Dasar' },
  { kode: 'menengah', nama: 'Menengah' },
  { kode: 'lanjut', nama: 'Lanjut' },
];

export type InfoBab = {
  slug: string;
  nomor: number;
  judul: string;
  ringkas: string;
  jenjang: JenjangBab;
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
    jenjang: 'dasar',
    warna: '#f0479b',
    warnaTeks: '#c23f85',
  },
  {
    slug: 'cara-menyuruh-ai',
    nomor: 2,
    judul: 'Cara menyuruh AI',
    ringkas: 'Menulis perintah yang jelas supaya hasilnya tidak meleset.',
    jenjang: 'dasar',
    warna: '#f58a07',
    warnaTeks: '#a4621b',
  },
  {
    slug: 'workflow-dasar',
    nomor: 3,
    judul: 'Workflow dasar',
    ringkas: 'Rencanakan, kerjakan, periksa, perbaiki, lalu putar lagi.',
    jenjang: 'dasar',
    warna: '#1fa855',
    warnaTeks: '#21814d',
  },
  {
    slug: 'edit-video',
    nomor: 4,
    judul: 'Praktik edit video',
    ringkas: 'Potong, susun, beri teks, atau beri suara. Ambil yang kamu butuhkan saja.',
    jenjang: 'dasar',
    warna: '#e8382c',
    warnaTeks: '#d3362e',
  },
  {
    slug: 'web-sederhana',
    nomor: 5,
    judul: 'Praktik membuat web sederhana',
    ringkas: 'Dari catatan ide sampai halaman yang terbuka di browsermu.',
    jenjang: 'dasar',
    warna: '#2f6bff',
    warnaTeks: '#2e67f3',
  },
  {
    slug: 'hubungkan-aplikasi',
    nomor: 6,
    judul: 'Menghubungkan AI ke aplikasi lain',
    ringkas: 'Supaya AI bisa membaca jadwal, email, atau file yang kamu pilih, dengan izin darimu.',
    jenjang: 'dasar',
    warna: '#0aa3a8',
    warnaTeks: '#127e88',
  },
  {
    slug: 'kalau-ai-salah',
    nomor: 7,
    judul: 'Kalau AI salah',
    ringkas: 'Mengenali jawaban yang melenceng, lalu menariknya kembali.',
    jenjang: 'dasar',
    warna: '#8a4dff',
    warnaTeks: '#864bf7',
  },
  {
    slug: 'model-llm',
    nomor: 8,
    judul: 'Model dan LLM',
    ringkas: 'Beda LLM, model, dan agent, dan kapan model kecil sudah cukup.',
    jenjang: 'menengah',
    warna: '#0b86c4',
    warnaTeks: '#0b74aa',
  },
  {
    slug: 'token',
    nomor: 9,
    judul: 'Token',
    ringkas: 'Cara AI memotong tulisan, dan kenapa itu menentukan biaya dan batas.',
    jenjang: 'menengah',
    warna: '#b93ad0',
    warnaTeks: '#a832bf',
  },
  {
    slug: 'konteks',
    nomor: 10,
    judul: 'Konteks',
    ringkas: 'Apa saja yang dibaca AI sebelum menjawab, dan kenapa ia bisa lupa.',
    jenjang: 'menengah',
    warna: '#0a8f64',
    warnaTeks: '#08805a',
  },
  {
    slug: 'embedding',
    nomor: 11,
    judul: 'Embedding',
    ringkas: 'Bagaimana komputer tahu dua hal mirip, walaupun kata-katanya berbeda.',
    jenjang: 'menengah',
    warna: '#c94f1a',
    warnaTeks: '#b84818',
  },
  {
    slug: 'rag',
    nomor: 12,
    judul: 'RAG: cari dulu, baru jawab',
    ringkas: 'Supaya AI menjawab dari dokumenmu, dan kamu bisa mengecek sumbernya.',
    jenjang: 'menengah',
    warna: '#962456',
    warnaTeks: '#8a2150',
  },
  {
    slug: 'tool-mcp',
    nomor: 13,
    judul: 'Tool dan MCP: alat kerja untuk AI',
    ringkas: 'Cara AI mengecek cuaca atau mengisi kalender, padahal ia hanya menulis.',
    jenjang: 'lanjut',
    warna: '#0b5b69',
    warnaTeks: '#0a5360',
  },
  {
    slug: 'instruksi-skill-memori',
    nomor: 14,
    judul: 'Instruksi, skill, dan memori: cukup bilang sekali',
    ringkas: 'Cara menitipkan keterangan ke AI supaya tidak kamu ketik di tiap obrolan.',
    jenjang: 'lanjut',
    warna: '#7d4e00',
    warnaTeks: '#734800',
  },
  {
    slug: 'banyak-agent',
    nomor: 15,
    judul: 'Bekerja dengan banyak agent: bagi, lalu satukan',
    ringkas: 'Cara memecah pekerjaan besar ke beberapa agent, dan kapan satu saja sudah cukup.',
    jenjang: 'lanjut',
    warna: '#3f4aa0',
    warnaTeks: '#3a4494',
  },
  {
    slug: 'loop-pengaman',
    nomor: 16,
    judul: 'Loop dan pengaman: jalan sendiri, ada remnya',
    ringkas:
      'Cara menyuruh AI mencoba sendiri sampai selesai, lengkap dengan batas berhenti dan izin darimu.',
    jenjang: 'lanjut',
    warna: '#5c6600',
    warnaTeks: '#4f5900',
  },
  {
    slug: 'praktik-rag',
    nomor: 17,
    judul: 'Praktik: tanya jawab dari dokumenmu sendiri',
    ringkas: 'Pilah berkasnya, tanyakan isinya, lalu cek jawabannya sampai ke kalimat aslinya.',
    jenjang: 'lanjut',
    warna: '#46566b',
    warnaTeks: '#354152',
  },
];

export type KelompokBab = InfoJenjang & {
  bab: InfoBab[];
};

/** Kelompokkan bab menurut urutan jenjang; jenjang tanpa bab tidak disertakan. */
export function kelompokkanBab(daftar: InfoBab[] = daftarBab): KelompokBab[] {
  return URUTAN_JENJANG.map((jenjang) => ({
    ...jenjang,
    bab: daftar.filter((b) => b.jenjang === jenjang.kode),
  })).filter((kelompok) => kelompok.bab.length > 0);
}

export function cariInfoBab(slug: string): InfoBab | undefined {
  return daftarBab.find((b) => b.slug === slug);
}
