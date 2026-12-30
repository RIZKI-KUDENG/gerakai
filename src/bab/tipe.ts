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
  /** Penjelasan tambahan yang dibuka bila perlu. */
  | { jenis: 'rincian'; judul: string; teks: string[] }
  /** Adegan di sela isi: nama berkas di src/ilustrasi/sela/, tanpa .tsx. */
  | { jenis: 'adegan'; nama: string }
  | BlokInteraksi
  | { jenis: 'latihan'; tugas: string; petunjuk: string[]; contoh: string };

/** `gambar` adalah nama berkas di src/ilustrasi/interaktif/, tanpa .tsx. */
export type BlokInteraksi =
  /** Penggeser dari kabur ke jelas. Tahap pertama tanpa keterangan; tiap tahap berikutnya menambah satu. */
  | {
      jenis: 'geser';
      judul: string;
      gambar: string;
      tahap: { perintah: string; akibat: string }[];
    }
  /** Tombol bahan yang menambah kalimat ke perintah. */
  | {
      jenis: 'racik';
      judul: string;
      gambar: string;
      awal: string;
      bahan: { nama: string; isi: string; akibat: string }[];
      lengkap: string;
    }
  /** Kalimat dengan kata samar yang bisa diketuk menjadi jelas. */
  | {
      jenis: 'samar';
      judul: string;
      gambar: string;
      kalimat: (string | { samar: string; jelas: string })[];
      lengkap: string;
    };

/** Props semua gambar interaktif. `aktif[i]` benar bila hal ke-i sudah jelas. */
export type GambarInteraktif = { aktif: boolean[]; label: string };

export type Bab = {
  slug: string;
  nomor: number;
  judul: string;
  ringkas: string;
  menitBaca: number;
  isi: Blok[];
};
