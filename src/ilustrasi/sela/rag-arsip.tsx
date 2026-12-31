import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { DiKandang, Kucing, LAMBANG } from '../interaktif/rag-potong';
import { JariJepit, Tangan } from '../potongan';
import './rag-arsip.css';

/** Punggung map berjajar di satu papan; `lewat` adalah tempat yang kosong. */
const deret = (y: number, lewat = -1) =>
  Array.from({ length: 12 }, (_, i) => (i === lewat ? '' : `M${22 + i * 34} ${y}h30v-92h-30Z`)).join('');
const label = (y: number, lewat = -1) =>
  Array.from({ length: 12 }, (_, i) => (i === lewat ? '' : `M${29 + i * 34} ${y - 78}h16v26h-16Z`)).join('');

/** Rak penuh map, meja kecil. Yang turun ke meja cuma selembar yang cocok. */
export default function SelaRagArsip() {
  return (
    <CeritaLepas
      kelas="rs"
      tinggi={420}
      label="Pembaca bertanya apakah kucing boleh ikut. Tangga kuning milik AI bergeser di depan rak penuh map dan berhenti di map nomor 4. Selembar aturan turun ke meja, lalu AI menjawab boleh asal di kandang, dengan nomor sumber 4. Pembaca mencocokkan lembar itu dengan jawabannya."
      langkah={[
        { judul: 'Tanya', teks: 'Kucing boleh ikut?' },
        { judul: 'Cari', teks: 'Map yang mana?' },
        { judul: 'Jawab', teks: 'Dari satu lembar.' },
        { judul: 'Cek', teks: 'Sesuai map nomor 4.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V388H0Z" />
      <path className="tanah" d="M0 388H680V420H0Z" />

      {/* Rak */}
      <path className="surat kayu" d="M4 14H446V388H4Z" />
      <path className="siluet" d="M16 26H434V128H16ZM16 142H434V244H16ZM16 258H434V360H16Z" />
      <path className="surat benda" d={deret(128) + deret(244, 8) + deret(360)} />
      <path className="latar" d={label(128) + label(244, 8) + label(360)} />

      {/* Tangga beroda milik AI */}
      <g transform="translate(309 0)">
        <g className="g-tangga">
          <path className="rute tangga" d="M-37 8V376M37 8V376M-37 50H37M-37 104H37M-37 212H37M-37 266H37M-37 320H37" />
          <path className="tinta" d="M-47 382a10 10 0 1 0 20 0a10 10 0 1 0-20 0M27 382a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />
        </g>
      </g>

      {/* Map nomor 4 */}
      <g transform="translate(309 228)">
        <g className="g-map">
          <path className="surat benda" d="M-15 0V-92H15V0Z" />
          <path className="surat" d="M-13-82H13V-42H-13Z" />
          <path className="ikon tipis" transform="translate(-7 -50) scale(.700)" d={tulisan('4')} />
        </g>
      </g>

      {/* Meja kecil */}
      <path className="surat kayu" d="M462 318H676V332H462ZM476 332H488V388H476ZM650 332H662V388H650Z" />

      {/* Pertanyaan pembaca */}
      <g transform="translate(574 74)">
        <g className="g-tanya">
          <path className="surat" d="M-80-54H80V54H-80Z" />
          <g transform="translate(-30 40) scale(.900)"><Kucing /></g>
          <path className="ikon" transform="translate(40 0) scale(1.500)" d="M-10-8q0-11 10-11t10 11-10 13m0 13v.5" />
        </g>
      </g>

      {/* Jawaban, disusun dari lembar itu */}
      <g transform="translate(618 250)">
        <g className="g-jawab">
          <path className="kertas" d="M-52-66H52V66H-52Z" />
          <g transform="translate(0 58) scale(.660)"><DiKandang /></g>
          <path className="ikon" d="M-38-42-30-34-14-54" />
          <path className="ikon sedang" transform="translate(24 -32) scale(.640)" d={tulisan('4')} />
        </g>
      </g>

      {/* Lembar aturannya, dijepit pembaca */}
      <g transform="translate(496 326)">
        <g className="g-tangan"><g transform="rotate(-84) scale(.900)"><JariJepit /></g></g>
      </g>
      <g transform="translate(512 250)">
        <g className="g-lembar">
          <path className="surat aksen" d="M-46-64H46V64H-46Z" />
          <path className="ikon putih sedang" transform="translate(0 14) scale(1.500)" d={LAMBANG.kandang} />
          <path className="ikon putih sedang" transform="translate(16 -34) scale(.640)" d={tulisan('4')} />
          <path className="ikon putih sedang" d="M-32-44H0" />
        </g>
      </g>
      <g transform="translate(496 326)">
        <g className="g-tangan"><g transform="rotate(-84) scale(.900)"><Tangan pose="jepit" /></g></g>
      </g>
    </CeritaLepas>
  );
}
