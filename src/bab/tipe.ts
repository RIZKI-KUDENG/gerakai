export type Blok =
  | { jenis: 'paragraf'; teks: string }
  | { jenis: 'subjudul'; teks: string }
  /**
   * Pembuka satu bagian yang bisa dibaca sendiri, pengganti `subjudul`. Daftar semua modul bab
   * dibuat otomatis di atas modul pertama. `siapkan` dilewati bila tidak ada yang perlu disiapkan.
   */
  | { jenis: 'modul'; judul: string; siapkan?: string; hasil: string }
  | { jenis: 'daftar'; butir: string[] }
  | { jenis: 'langkah'; butir: { judul: string; teks: string }[] }
  | { jenis: 'istilah'; kata: string; arti: string }
  | { jenis: 'prompt'; judul: string; isi: string }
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
  /** Penggeser bertahap. Tahap pertama adalah keadaan awal; tiap tahap berikutnya menambah satu. */
  | {
      jenis: 'geser';
      judul: string;
      gambar: string;
      /** Nama penggeser untuk pembaca layar. Bawaan: "Kejelasan perintah". */
      kendali?: string;
      /** Tulisan di kiri dan kanan penggeser. Bawaan: "Kabur" dan "Jelas". */
      ujung?: [string, string];
      tahap: { perintah: string; akibat: string }[];
    }
  /** Tombol bahan yang menambah kalimat ke perintah. */
  | {
      jenis: 'racik';
      judul: string;
      gambar: string;
      awal: string;
      bahan: { nama: string; isi: string; akibat: string }[];
      /** Balasan selama belum ada yang baru dipilih, pengganti hitungan bahan. */
      sisa?: string;
      lengkap: string;
    }
  /** Kalimat dengan kata samar yang bisa diketuk menjadi jelas. */
  | {
      jenis: 'samar';
      judul: string;
      gambar: string;
      kalimat: (string | { samar: string; jelas: string; akibat?: string })[];
      /** Balasan selama belum ada yang baru diketuk, pengganti hitungan kata. */
      sisa?: string;
      lengkap: string;
    }
  /** Tepat satu pilihan aktif. Yang pertama aktif sejak awal. */
  | {
      jenis: 'pilih';
      judul: string;
      gambar: string;
      pilihan: { nama: string; isi: string; akibat: string }[];
    }
  /** Menyusun potongan. Kunci `selesai` adalah urutan indeks potongan, misalnya '120'. */
  | {
      jenis: 'urut';
      judul: string;
      gambar: string;
      awal: string;
      potongan: { nama: string; isi: string; akibat: string }[];
      selesai: Record<string, string>;
    }
  /** Draf dengan satu bagian keliru: betulkan dulu atau langsung setujui. `aktif` = [dibetulkan, disetujui]. */
  | {
      jenis: 'setuju';
      judul: string;
      gambar: string;
      /** Sebelum bagian yang keliru, bagian yang keliru, sesudahnya. */
      draf: [string, string, string];
      betul: string;
      awal: string;
      diperbaiki: string;
      terkirimSalah: string;
      terkirimBenar: string;
    };

/**
 * Props semua gambar interaktif. `aktif[i]` benar bila hal ke-i sudah jelas atau dipilih.
 * `urutan` hanya diisi jenis `urut`: indeks potongan yang sudah terpasang, dari kiri.
 */
export type GambarInteraktif = { aktif: boolean[]; label: string; urutan?: number[] };

export type Bab = {
  slug: string;
  nomor: number;
  judul: string;
  ringkas: string;
  menitBaca: number;
  isi: Blok[];
};
