import { CeritaLepas } from '../KerangkaCerita';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Kepala, Tangan } from '../potongan';
import './praktik-rag.css';

/** `d` tulisan yang rata tengah di `0`. */
export const tengah = (teks: string) => tulisan(teks, -lebarTulisan(teks) / 2);

/** Berkas aturan kos, `0 0` di tengah tepi atas. Yang berlaku berwarna bab, yang usang terlipat ujungnya. */
export function Aturan({ tahun }: { tahun: '2022' | '2026' }) {
  const baru = tahun === '2026';
  return (
    <>
      <path className={baru ? 'surat aksen' : 'surat kayu'} d={baru ? 'M-46 0H46V190H-46Z' : 'M-46 0H26L46 20V190H-46Z'} />
      {!baru && <path className="surat" d="M26 0V20H46Z" />}
      <path className={baru ? 'ikon putih' : 'ikon'} transform="translate(0 62) scale(.660)" d={tengah(tahun)} />
      <path className={baru ? 'ikon putih sedang' : 'ikon sedang'} d="M-30 84H30M-30 100H14" />
    </>
  );
}

/** Nomor penunjuk sumber, sama di jawaban dan di barisnya. */
export function Nomor() {
  return (
    <>
      <path className="surat aksen" d="M-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
      <path className="ikon putih" transform="translate(-3 13) scale(.740)" d={tengah('1')} />
    </>
  );
}

/** Kartu penduduk milik penghuni lain, `0 0` di tengah tepi atas. */
function Ktp() {
  return (
    <>
      <path className="surat benda" d="M-46 0H46V190H-46Z" />
      <path className="ikon" transform="translate(0 42) scale(.660)" d={tengah('KTP')} />
      <g transform="translate(0 78) scale(1.050)"><Ikon nama="orang" kelas="ikon sedang" /></g>
    </>
  );
}

/** Kotak berkas milik AI: yang dibaca hanya yang ada di dalamnya. `lebar` dari `x` 0. */
export function KotakAI({ lebar }: { lebar: number }) {
  return (
    <>
      <path className="kertas" d={`M0 0H${lebar}V102H0Z`} />
      <path className="ikon" transform={`translate(${lebar / 2} 72) scale(1.200)`} d={tengah('AI')} />
    </>
  );
}

/** Semua berkas kos dimasukkan begitu saja, lalu data penghuni lain ikut keluar sebagai jawaban. */
export default function AdeganPraktikRag() {
  return (
    <CeritaLepas
      kelas="pr"
      tinggi={440}
      label="Aturan kos 2026, aturan 2022, dan KTP penghuni dimasukkan sekaligus ke kotak kuning AI. Saat pembaca bertanya soal kamar 2, KTP itu ikut keluar. Pembaca kaget, lalu memindahkan aturan lama dan KTP ke kotak bergembok. Pertanyaan soal memasak kini dijawab dari aturan 2026: di dapur."
      langkah={[
        { judul: 'Masukkan semua', teks: 'Tanpa dipilah.' },
        { judul: 'KTP ikut keluar', teks: 'Punya penghuni lain.' },
        { judul: 'Sisihkan', teks: 'Lama dan rahasia.' },
        { judul: 'Tanya lagi', teks: 'Dijawab: di dapur.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V404H0Z" />
      <path className="tanah" d="M0 404H680V440H0Z" />

      {/* Berkas di belakang muka kotak */}
      <g transform="translate(246 104)"><g className="g-masuk"><Aturan tahun="2026" /></g></g>
      <g transform="translate(532 104)"><g className="g-pindah"><Aturan tahun="2022" /></g></g>
      <g transform="translate(626 104)"><g className="g-pindah"><Ktp /></g></g>

      {/* Tangan pembaca memindahkan yang lama dan yang rahasia */}
      <g transform="translate(579 100)">
        <g className="g-tangan"><g transform="rotate(90) scale(.950)"><Tangan pose="genggam" /></g></g>
      </g>

      {/* Meja, kotak AI, dan kotak bergembok */}
      <path className="surat kayu" d="M188 316H700V334H188ZM214 334H230V404H214Z" />
      <g transform="translate(196 214)"><KotakAI lebar={286} /></g>
      <path className="surat benda" d="M486 212H674V316H486Z" />
      <g transform="translate(580 264) scale(1.900)"><Ikon nama="gembok" kelas="ikon tipis" /></g>

      {/* Jawaban keluar dari bawah kotak */}
      <path className="tinta" d="M228 302H450V312H228Z" />
      <g transform="translate(339 308)">
        <g className="g-bocor">
          <path className="kertas" d="M-86 0H86V112H-86Z" />
          <path className="surat benda" d="M-70 18H70V98H-70Z" />
          <g transform="translate(-36 56) scale(1.200)"><Ikon nama="orang" kelas="ikon sedang" /></g>
          <path className="ikon sedang" transform="translate(32 54) scale(.640)" d={tengah('KTP')} />
          <path className="ikon sedang" d="M4 70H58M4 84H44" />
        </g>
        <g className="g-jawab">
          <path className="kertas" d="M-102 0H102V84H-102Z" />
          <path className="ikon" transform="translate(0 58) scale(.900)" d={tengah('di dapur')} />
        </g>
      </g>

      {/* Pertanyaan pembaca */}
      <g transform="translate(100 118)">
        <g className="g-tanya-1">
          <path className="surat" d="M-90-98H92V-22H26L4 4 2-22H-90Z" />
          <path className="ikon sedang" transform="translate(-17 -48) scale(.700)" d={tengah('kamar 2')} />
          <g transform="translate(72 -61) scale(.950)"><Ikon nama="tanya" /></g>
        </g>
        <g className="g-tanya-2">
          <path className="surat" d="M-90-98H92V-22H26L4 4 2-22H-90Z" />
          <path className="ikon sedang" transform="translate(-18 -48) scale(.860)" d={tengah('masak')} />
          <g transform="translate(66 -61) scale(.950)"><Ikon nama="tanya" /></g>
        </g>
      </g>

      {/* Pembaca, pengurus berkas kos */}
      <path className="baju" d="M6 440V370Q12 330 56 324H120Q170 330 176 370V440Z" />
      <g transform="translate(84 336) scale(1.300)">
        <g className="g-kepala"><Kepala /></g>
      </g>
    </CeritaLepas>
  );
}
