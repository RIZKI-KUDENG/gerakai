import { KerangkaCerita } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import './praktik-rag.css';

/** Tiga map di meja balai; hanya panduan baru dan aman yang ikut masuk. */
export default function AdeganPraktikRag() {
  return (
    <KerangkaCerita
      kelas="pr"
      label="Di meja balai bercampur aturan tahun 2026, aturan lama, dan daftar nomor pribadi. Pembaca memilih aturan terbaru, menyisihkan aturan lama, lalu menutup daftar rahasia. Hanya bahan yang aman dibawa masuk untuk ditanyakan."
      langkah={[
        { judul: 'Periksa tahun', teks: '2026 di map.' },
        { judul: 'Sisihkan lama', teks: 'Aturan 2022 keluar.' },
        { judul: 'Jaga rahasia', teks: 'Daftar nomor ditutup' },
        { judul: 'Pilih sumber', teks: 'Hanya yang aman.' },
      ]}
      surat={<></>}
      belakang={
        <>
          <path className="dinding" d="M0 292H680V480H0Z" />
          <path className="kayu" d="M382 382H680V402H382ZM400 402H414V455H400ZM650 402H664V455H650Z" />
          <path className="tanah" d="M0 462H680V480H0Z" />
        </>
      }
      depan={
        <>
          {/* Panduan terbaru di meja */}
          <g transform="translate(452 369)">
            <g className="g-baru">
              <path className="surat aksen" d="M-62-80H62V80H-62Z" />
              <path className="ikon putih" transform="translate(-43 -22) scale(.62)" d={tulisan('2026')} />
              <path className="ikon putih" d="M-38 20H38M-38 42H24" />
            </g>
          </g>
          {/* Aturan lama bergeser keluar dari map yang dipakai */}
          <g transform="translate(534 369)">
            <g className="g-lama">
              <path className="surat kayu" d="M-60-76H60V76H-60Z" />
              <path className="ikon" transform="translate(-42 -18) scale(.58)" d={tulisan('2022')} />
              <path className="coret" d="M-35 25 34 47M-34 48 34 24" />
            </g>
          </g>
          {/* Daftar kontak tetap tertutup */}
          <g transform="translate(612 369)">
            <g className="g-rahasia">
              <path className="surat benda" d="M-56-72H56V72H-56Z" />
              <path className="ikon" d="M-34-32H-8M6-32H34M-34-8H-8M6-8H34M-34 16H-8M6 16H34" />
              <g className="g-tutup">
                <path className="surat kayu" d="M-44 32H44V58H-44Z" />
                <path className="ikon" d="M-21 44H21" />
              </g>
            </g>
          </g>
          <path className="surat kayu" d="M376 454H672V462H376Z" />
        </>
      }
    />
  );
}
