import { KerangkaCerita } from '../KerangkaCerita';
import { Surat } from '../Panggung';
import './web-sederhana.css';

export default function AdeganWebSederhana() {
  return (
    <KerangkaCerita
      kelas="ws"
      label="Seseorang menyuruh layang-layang membuat halaman web. Gambar, teks, tombol, dan judul turun satu per satu, tetapi judulnya mendarat di bawah. Ia mengirim perbaikan, dan judul pindah ke atas."
      langkah={[
        { judul: 'Suruh', teks: 'Buat halaman web.' },
        { judul: 'AI menyusun', teks: 'Satu per satu.' },
        { judul: 'Periksa', teks: 'Kok judul di bawah?' },
        { judul: 'Betulkan', teks: 'Judul taruh di atas.' },
      ]}
      ulur
      ekor="M0 0Q14 12 2 24T8 46"
      tangan={<path className="jari" d="M6-7H26" />}
      surat={
        <>
          <Surat ke={1}>
            <path className="goresan" d="M121-3h32v18h-32ZM121 3h32" />
          </Surat>
          <Surat ke={2}>
            <path className="goresan" d="M73 15V-1m-8 7 8-8 8 8" />
          </Surat>
        </>
      }
      depan={
        <>
          <path
            className="halaman-web"
            d="M452 162H652V446H452ZM452 184H652M462 173h.1M472 173h.1M482 173h.1"
          />
          <g transform="translate(552 278)">
            <g className="g-potong-gambar">
              <path className="kertas muda" d="M-86-40H86V40H-86Z" />
              <path className="kertas" d="M-78 38-34-14-4 20 24-8 78 38Z" />
              <circle className="kertas" cx="46" cy="-20" r="9" />
            </g>
          </g>
          <g transform="translate(552 353)">
            <g className="g-potong-teks">
              <path className="kertas muda" d="M-86-23H86V23H-86Z" />
              <path className="garis" d="M-74-11H72M-74 0H64M-74 11H20" />
            </g>
          </g>
          <g transform="translate(552 408)">
            <g className="g-potong-tombol">
              <path
                className="tombol-web"
                d="M-44-16H44Q50-16 50-10V10Q50 16 44 16H-44Q-50 16-50 10V-10Q-50-16-44-16Z"
              />
              <path className="label-web" d="M-22 0H22" />
            </g>
          </g>
          <g transform="translate(552 210)">
            <g className="g-potong-judul">
              <path className="kertas" d="M-86-16H86V16H-86Z" />
              <path className="tulisan" d="M-70 0H-8M10 0H44" />
            </g>
          </g>
        </>
      }
    />
  );
}
