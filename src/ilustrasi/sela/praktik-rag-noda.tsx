import { tengah } from '../adegan/praktik-rag';
import { tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Tangan } from '../potongan';
import './praktik-rag-noda.css';

/** Foto kertas yang kena kopi: AI hanya mendapat huruf yang selamat. Kertasnya diketik ulang. */
export default function SelaNoda() {
  return (
    <CeritaLepas
      kelas="pn"
      tinggi={420}
      label="Kertas jadwal sampah di meja kena tumpahan kopi. Bingkai kuning AI membacanya, tetapi di layar hanya muncul huruf Se dan bagian kosong. Tangan pembaca menaruh kertas baru yang diketik jelas di atasnya. AI membaca lagi, dan sekarang tertulis Selasa."
      langkah={[
        { judul: 'Kena kopi', teks: 'Harinya tertutup.' },
        { judul: 'AI membaca', teks: 'Cuma dapat "Se".' },
        { judul: 'Ketik ulang', teks: 'Selasa, jelas.' },
        { judul: 'Cek lagi', teks: 'Harinya terbaca.' },
      ]}
    >
      {/* Meja dari atas */}
      <path className="kayu" d="M0 0H680V420H0Z" />

      {/* Kertas lama dan kopinya */}
      <g transform="translate(182 214) rotate(-4)">
        <path className="surat" d="M-134-176H134V176H-134Z" />
        <path className="ikon" transform="translate(0 -98) scale(1.150)" d={tengah('sampah')} />
        <path className="ikon" transform="translate(0 20) scale(1.350)" d={tengah('Selasa')} />
        <path className="ikon sedang" d="M-96 76H96M-96 106H70M-96 136H84" />
        <path className="noda" transform="translate(12 0)" d="M-34-52C6-78 66-66 112-60 150-54 160-10 142 26 130 62 74 48 34 56-14 64-46 40-42 4-40-18-58-34-34-52Z" />
      </g>
      <path className="surat" d="M318 332a42 42 0 1 0 84 0a42 42 0 1 0-84 0M334 334a25 25 0 1 0 50 0a25 25 0 1 0-50 0M377 316q16-14 18 0t-12 15" />
      <path className="noda" d="M341 334a18 18 0 1 0 36 0a18 18 0 1 0-36 0" />

      {/* Kertas baru dari pembaca */}
      <g transform="translate(182 214)">
        <g className="g-tangan"><g transform="translate(0 -160) rotate(90) scale(.950)"><JariJepit /></g></g>
        <g className="g-baru">
          <path className="surat aksen" d="M-140-180H140V180H-140Z" />
          <path className="ikon putih" transform="translate(0 -70) scale(1.150)" d={tengah('sampah')} />
          <path className="ikon putih" transform="translate(0 40) scale(1.350)" d={tengah('Selasa')} />
          <path className="ikon putih" d="M-96 92H96M-96 124H60" />
        </g>
        <g className="g-tangan"><g transform="translate(0 -160) rotate(90) scale(.950)"><Tangan pose="jepit" /></g></g>
      </g>

      {/* Bingkai baca milik AI */}
      <g transform="translate(182 214)">
        <path className="rute bingkai g-bingkai" d="M-152-140V-190H-102M102-190H152V-140M152 140V190H102M-102 190H-152V140" />
      </g>

      {/* Ponsel: yang benar-benar didapat AI */}
      <path className="surat benda" d="M424 34H640Q660 34 660 54V386Q660 406 640 406H424Q404 406 404 386V54Q404 34 424 34Z" />
      <path className="latar" d="M418 58H646V382H418Z" />
      <g transform="translate(532 220)">
        <g className="g-hasil">
          <path className="kertas" d="M-102-116H102V116H-102Z" />
          <path className="ikon" transform="translate(0 -44) scale(.980)" d={tengah('sampah')} />
          <g className="g-kurang">
            <path className="ikon" transform="translate(-82 66) scale(1.150)" d={tulisan('Se')} />
            <path className="surat putus kosong" d="M-14 14H84V76H-14Z" />
            <g transform="translate(35 45)"><Ikon nama="tanya" /></g>
          </g>
          <path className="ikon g-lengkap" transform="translate(0 66) scale(1.150)" d={tengah('Selasa')} />
        </g>
      </g>
    </CeritaLepas>
  );
}
