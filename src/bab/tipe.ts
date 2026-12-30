export type Blok =
  | { jenis: 'paragraf'; teks: string }
  | { jenis: 'subjudul'; teks: string }
  | { jenis: 'daftar'; butir: string[] }
  | { jenis: 'langkah'; butir: { judul: string; teks: string }[] }
  | { jenis: 'istilah'; kata: string; arti: string }
  | { jenis: 'prompt'; judul: string; isi: string }
  | { jenis: 'banding'; kabur: string; jelas: string; alasan: string[] }
  | { jenis: 'catatan'; teks: string }
  | { jenis: 'cerita'; teks: string }
  | { jenis: 'latihan'; tugas: string; petunjuk: string[]; contoh: string };

export type Bab = {
  slug: string;
  nomor: number;
  judul: string;
  ringkas: string;
  menitBaca: number;
  isi: Blok[];
};
