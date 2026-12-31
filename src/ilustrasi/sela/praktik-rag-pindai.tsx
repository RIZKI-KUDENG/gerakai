import { CeritaLepas } from '../KerangkaCerita';
import { tulisan } from '../huruf';
import { JariJepit, Tangan } from '../potongan';
import './praktik-rag-pindai.css';

/** Pratinjau pindaian gelap berubah setelah tangan mengganti lembar dengan salinan jelas. */
export default function PindaiPraktikRag() {
  return (
    <CeritaLepas
      kelas="prp"
      tinggi={440}
      label="Pratinjau pindaian aturan terlihat gelap dan miring. Tangan menggantinya dengan salinan yang tegak dan terang, sehingga baris tulisannya terbaca."
      langkah={[
        { judul: 'Lihat pratinjau', teks: 'Tulisan kabur.' },
        { judul: 'Ganti salinan', teks: 'Ganti dengan terang.' },
        { judul: 'Periksa kata', teks: 'Periksa tiap kata.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V398H0Z" />
      <path className="tanah" d="M0 398H680V440H0Z" />
      {/* Ponsel menampilkan hasil pindai, bukan lembar aslinya. */}
      <path className="surat benda" d="M238 34H442Q464 34 464 58V366Q464 388 442 388H238Q216 388 216 366V58Q216 34 238 34Z" />
      <path className="surat" d="M246 66H434V342H246Z" />
      <g className="g-kabur">
        <path className="surat kayu" d="M270 98 414 112 399 292 254 278Z" />
        <path className="ikon tipis" d="M292 136 390 146M289 164 384 175M286 192 378 202M283 220 372 230M280 248 366 258" />
        <path className="surat benda" d="M246 66H434V342H246Z" opacity=".46" />
      </g>
      <g className="g-jelas">
        <path className="surat" d="M262 92H418V306H262Z" />
        <path className="ikon" transform="translate(286 138) scale(.58)" d={tulisan('BALAI')} />
        <path className="ikon" d="M284 170H396M284 198H396M284 226H376M284 254H396" />
        <path className="ikon tipis" d="M284 282H372" />
      </g>
      <path className="surat kayu" d="M296 362H384V370H296Z" />
      {/* Jari menunjuk teks pada pratinjau. */}
      <g transform="translate(488 242)">
        <g className="g-tangan"><g transform="rotate(-68) scale(.8)"><JariJepit /></g></g>
      </g>
      <g transform="translate(488 242)">
        <g className="g-tangan"><g transform="rotate(-68) scale(.8)"><Tangan pose="jepit" /></g></g>
      </g>
    </CeritaLepas>
  );
}
