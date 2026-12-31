import type { GambarInteraktif } from '../../bab/tipe';
import { Aturan, KotakAI, tengah } from '../adegan/praktik-rag';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

const LAMA = 0;
const BARU = 1;

function Jawaban({ teks }: { teks: string }) {
  return (
    <>
      <path className="kertas" d="M-80 0H80V58H-80Z" />
      <path className="ikon" transform="translate(0 41) scale(.950)" d={tengah(teks)} />
    </>
  );
}

/** Aturan yang masuk kotak menentukan di mana nasi dimasak, dan listrik kos menanggung akibatnya. */
export default function PilihBerkas({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const padam = ke === LAMA;
  const matang = ke === BARU;
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V440H0Z" />

      {/* Kotak AI dan aturan yang ada di dalamnya */}
      <g transform="translate(66 34)"><Muncul saat={ke !== BARU}><Aturan tahun="2022" /></Muncul></g>
      <g transform="translate(166 34)"><Muncul saat={ke !== LAMA}><Aturan tahun="2026" /></Muncul></g>
      <path className="surat kayu" d="M-9 244H228V260H-9Z" />
      <g transform="translate(14 142)"><KotakAI lebar={204} /></g>
      <path className="tinta" d="M28 232H204V241H28Z" />
      <g transform="translate(116 238)"><Muncul saat={!matang}><Jawaban teks="kamar" /></Muncul></g>
      <g className="g-dapur" style={{ transform: `translate(116px, ${matang ? 238 : 312}px)` }}>
        <Muncul saat={!padam}><Jawaban teks="dapur" /></Muncul>
      </g>

      {/* Kamar dan dapur */}
      <path className="surat" d="M248 60H668V416H248Z" />
      <path className="siluet g-gelap" style={{ opacity: padam ? 1 : 0 }} d="M250 62H666V414H250Z" />
      <path className="surat kayu" d="M240 46H676V62H240ZM452 62H464V230H452ZM240 408H676V424H240Z" />
      {(['kamar', 'dapur'] as const).map((nama, i) => (
        <g key={nama} transform={`translate(${350 + i * 216} 0)`}>
          <path className="surat" d="M-62 14H62V60H-62Z" />
          <path className="ikon sedang" transform="translate(0 47) scale(.780)" d={tengah(nama)} />
          <path className="ikon tipis" d="M0 62V96" />
          <path className="surat benda" d="M-30 122Q-28 96 0 96T30 122Z" />
          <path className="ikon sedang g-terang" style={{ opacity: padam ? 0 : 1 }} d="M-30 140-42 156M-10 142-14 162M10 142 14 162M30 140 42 156" />
        </g>
      ))}

      {/* Kasur dan bantal; kompor dan panci */}
      <path className="surat kayu" d="M256 330H268V408H256ZM256 376H352V408H256Z" />
      <path className="surat" d="M268 352H352V378H268ZM272 336H310V354H272Z" />
      <path className="surat kayu" d="M366 330H446V408H366Z" />
      <path className="surat kayu" d="M474 330H664V408H474Z" />
      <path className="surat benda" d="M584 318H658V330H584ZM592 276H650V318H592ZM586 266H656V276H586Z" />

      {/* Penanak nasi pindah menurut jawaban AI */}
      <g className="g-nasi" style={{ transform: `translate(${[406, 522, 458][ke]}px, ${ke === 2 ? 408 : 330}px)` }}>
        <path className="surat" d="M-38-56H38V-10Q38 0 28 0H-28Q-38 0-38-10Z" />
        <path className="surat benda" d="M-42-56Q-38-86 0-86T42-56Z" />
        <path className="ikon" d="M-10-92H10M-8-24H8" />
      </g>
      <g transform="translate(522 226)">
        <Muncul saat={matang}><path className="ikon" d="M-18 8q-9-10 0-20t0-20M0 8q-9-10 0-20t0-20M18 8q-9-10 0-20t0-20" /></Muncul>
      </g>
      <g transform="translate(406 190) scale(1.700)">
        <Muncul saat={padam}><path className="surat" d="M6-26-14 4H-1L-6 26 14-5H1Z" /></Muncul>
      </g>
      <g transform="translate(458 262) scale(1.700)">
        <Muncul saat={ke === 2}><Ikon nama="tanya" /></Muncul>
      </g>
    </svg>
  );
}
