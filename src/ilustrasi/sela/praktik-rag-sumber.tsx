import { Nomor, tengah } from '../adegan/praktik-rag';
import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { Tangan } from '../potongan';
import './praktik-rag-sumber.css';

/** Kantong sampah terikat, `0 0` di tengah alasnya. */
function Kantong() {
  return <path className="siluet" d="M-44 0Q-62-40-30-70L-8-84-22-104H22L8-84 30-70Q62-40 44 0Z" />;
}

/** Jawabannya benar tetapi kurang. Jamnya baru ketahuan setelah sumbernya dibuka. */
export default function SelaSumber() {
  return (
    <CeritaLepas
      kelas="ps"
      tinggi={420}
      label="AI menjawab Selasa, dengan angka 1 di sampingnya. Jari pembaca mengetuk angka itu, lalu aturan kos terbuka di baris yang dipakai: Selasa pukul 6. Kantong sampah ditaruh di depan pagar pagi-pagi, dan gerobak sampah mengangkutnya."
      langkah={[
        { judul: 'AI menjawab', teks: 'Sampah: Selasa.' },
        { judul: 'Ketuk angkanya', teks: 'Aturannya terbuka.' },
        { judul: 'Baca barisnya', teks: 'Ternyata pukul 6.' },
        { judul: 'Terangkut', teks: 'Keluar pagi-pagi.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V346H0Z" />
      <path className="tanah" d="M0 346H680V420H0Z" />

      {/* Pagar kos */}
      <path className="surat kayu" d="M350 186H700V204H350ZM350 300H700V318H350Z" />
      {[362, 416, 470, 524, 578, 632].map((x) => (
        <path key={x} className="surat kayu" d={`M${x} 166L${x + 17} 146 ${x + 34} 166V346H${x}Z`} />
      ))}

      {/* Gerobak datang mengambil kantongnya */}
      <g transform="translate(560 306)"><g className="g-kantong"><Kantong /></g></g>
      <g className="g-gerobak">
        <path className="surat benda" d="M452 266H672L652 360H472Z" />
        <g transform="translate(562 300) scale(1.250)"><Ikon nama="sampah" kelas="ikon tipis" /></g>
        <path className="bangku" d="M452 266 404 248" />
        <path className="surat" d="M530 364a32 32 0 1 0 64 0a32 32 0 1 0-64 0" />
        <path className="ikon" d="M562 364v.1" />
      </g>

      {/* Pertanyaan pembaca, tertutup aturan yang terbuka */}
      <path className="surat" d="M48 152H296V238H104L74 268 78 238H48Z" />
      <path className="ikon" transform="translate(148 208) scale(.980)" d={tengah('sampah')} />
      <g transform="translate(256 194) scale(1.200)"><Ikon nama="tanya" /></g>

      {/* Aturan kos, terbuka di baris yang dipakai AI */}
      <g transform="translate(172 112)">
        <g className="g-aturan">
          <path className="surat aksen" d="M-140 0H140V286H-140Z" />
          <path className="ikon putih" d="M-108 40H92M-108 66H60" />
          <g className="g-baris">
            <path className="surat" d="M-126 92H126V236H-126Z" />
            <path className="ikon" transform="translate(-18 148) scale(1.150)" d={tengah('Selasa')} />
            <path className="ikon" transform="translate(0 214) scale(1.150)" d={tengah('pukul 6')} />
          </g>
          <path className="ikon putih" d="M-108 260H80" />
        </g>
      </g>

      {/* Jawaban AI dan nomor penunjuk sumbernya */}
      <path className="kertas" d="M22 20H322V112H22Z" />
      <path className="ikon" transform="translate(134 84) scale(1.200)" d={tengah('Selasa')} />
      <g transform="translate(272 66)">
        <g className="g-nomor">
          <g transform="scale(1.270)"><Nomor /></g>
        </g>
      </g>

      {/* Telunjuk pembaca */}
      <g transform="translate(292 78)">
        <g className="g-tangan">
          <g transform="rotate(-128)">
            <path className="jari besar" d="M-40-22H-2" />
            <path className="baju" d="M-300-24H-700V32H-300Z" />
            <g transform="translate(-38 4)"><Tangan pose="genggam" /></g>
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
