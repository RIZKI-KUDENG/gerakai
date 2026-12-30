import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Layang } from '../potongan';
import './ai-itu-apa-peta.css';

/** Peta kampung dari atas: rute AI melintas sungai tanpa jembatan, lalu penanda memutar. */
export default function SelaPeta() {
  return (
    <CeritaLepas
      kelas="ap"
      tinggi={420}
      label="Peta kampung dari atas. Layang-layang menggambar garis tegas ke sebuah rumah, menyeberangi sungai. Penanda kamu mengikutinya, lalu berhenti karena di sana tidak ada jembatan. Kamu memutar lewat jembatan yang asli dan sampai."
      langkah={[
        { judul: 'AI menunjuk jalan', teks: 'Garisnya tegas.' },
        { judul: 'Kamu ikuti', teks: 'Lurus saja.' },
        { judul: 'Lho, sungai', teks: 'Jembatannya tak ada.' },
        { judul: 'Cek sendiri', teks: 'Lewat jembatan asli.' },
      ]}
    >
      <path className="benda" d="M330 0H400V420H330Z" />
      <path className="kayu" d="M322 40H408V100H322Z" />
      <path className="dinding" d="M0 0H60V420H0ZM120 0H200V40H120ZM120 100H200V184H120ZM120 244H330V420H120ZM260 100H330V184H260ZM260 0H330V40H260ZM400 0H680V40H400ZM400 100H570V184H400ZM400 244H680V420H400ZM630 100H680V184H630Z" />
      <path className="benang" d="M330 0V40M400 0V40M330 100V420M400 100V420" />
      <path className="garis-tipis" d="M346 130q8-8 16 0t16 0M350 176q8-8 16 0t16 0M346 214q8-8 16 0t16 0M350 262q8-8 16 0t16 0M346 312q8-8 16 0t16 0M350 362q8-8 16 0t16 0M350 14q8-8 16 0t16 0" />
      <path className="garis" d="M322 40H408M322 100H408M340 40V100M356 40V100M374 40V100M390 40V100" />
      <g transform="translate(90 360)">
        <g className="g-rute-1">
          <path className="rute" d="M0 0V-146" />
        </g>
      </g>
      <g transform="translate(90 214)">
        <g className="g-rute-2">
          <path className="rute" d="M0 0H480" />
        </g>
      </g>
      <g className="g-benang">
        <path className="langkah-kaki" d="M230 214V70H600V170" />
      </g>
      <g transform="translate(600 214) scale(1.500)">
        <path className="surat" d="M-24-24H24V24H-24Z" />
        <Ikon nama="rumah" />
      </g>
      <g transform="translate(366 214) scale(1.500)">
        <g className="g-buntu">
          <Ikon nama="silang" />
        </g>
      </g>
      <g transform="translate(540 300)">
        <g className="g-layang">
          <g transform="scale(.620)">
            <Layang />
          </g>
        </g>
      </g>
      <g transform="translate(600 176)">
        <g className="g-kamu">
          <path className="surat aksen" d="M0 0C-8-15-22-24-22-39A22 22 0 0 1 22-39C22-24 8-15 0 0Z" />
          <circle className="titik" cy="-39" r="8" />
        </g>
      </g>
    </CeritaLepas>
  );
}
