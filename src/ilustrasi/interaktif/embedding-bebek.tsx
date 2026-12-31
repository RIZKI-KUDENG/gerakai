import type { GambarInteraktif } from '../../bab/tipe';
import { Dicari } from '../adegan/embedding';
import { tulisan } from '../huruf';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Letak kartu untuk tiap kalimat, dan benda terdekat yang ditunjuk pita. */
const LETAK = [
  { kartu: [214, 176], pita: 'M196 186 116 222' },
  { kartu: [462, 176], pita: 'M500 190 560 236' },
  { kartu: [200, 350], pita: 'M262 350 382 362' },
  { kartu: [330, 350], pita: 'M262 350 300 350' },
];

/** Tiga tempat di satu lapangan: warung makan, bengkel, kandang. Kata yang sama mendarat di tempat berbeda. */
export default function PilihBebek({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const [x, y] = LETAK[ke].kartu;
  return (
    <svg className="panggung kanvas interaktif eb" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V440H0Z" />

      {/* Warung makan: tenda, meja, ayam goreng, ikan bakar */}
      <path className="surat kayu" d="M22 100H32V288H22ZM268 100H278V288H268ZM12 262H288V280H12Z" />
      <path className="surat benda" d="M10 70 34 24H266L290 70V96Q276 112 262 96 248 112 234 96 220 112 206 96 192 112 178 96 164 112 150 96 136 112 122 96 108 112 94 96 80 112 66 96 52 112 38 96 24 112 10 96Z" />
      <path className="surat" d="M46 246H142L128 262H60ZM160 246H248L236 262H172Z" />
      <path className="surat kayu" d="M72 244C60 226 74 208 94 212 112 216 112 238 98 246ZM100 226 122 212Q130 206 132 214T124 222L106 234ZM168 240Q190 220 216 238L236 226V252L216 242Q190 256 168 240Z" />

      {/* Bengkel: papan, ban, motor */}
      <path className="surat kayu" d="M404 24H664V42H404ZM414 42H424V280H414ZM644 42H654V280H644Z" />
      <path className="surat benda" d="M446 58H482V74H446ZM460 74H468V120H460ZM506 58a14 14 0 1 0 28 0a14 14 0 1 0-28 0" />
      <path className="ikon sedang" d="M592 74a24 24 0 1 0 48 0a24 24 0 1 0-48 0M606 74a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />
      <g transform="translate(572 236)">
        <path className="surat benda" d="M-52-14-40-38H-6L6-12H28L42-44H54L62-16 36 12H-34Z" />
        <path className="bangku" d="M42-44 34-58H50M-46-40H-12" />
        <path className="surat" d="M-66 22a22 22 0 1 0 44 0a22 22 0 1 0-44 0M30 22a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
        <path className="tinta" d="M-51 22a7 7 0 1 0 14 0a7 7 0 1 0-14 0M45 22a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />
      </g>

      {/* Kandang: pagar, ayam, wadah makan */}
      <path className="tanah" d="M0 300H680V440H0Z" />
      <path className="surat kayu" d="M136 326H548V338H136ZM136 382H548V394H136Z" />
      <path className="surat kayu" d="M150 414V316L160 304 170 316V414ZM500 414V316L510 304 520 316V414ZM326 414V316L336 304 346 316V414Z" />
      <g transform="translate(414 370)">
        <path className="surat kayu" d="M-26-34q-2-12 6-8 2-8 8-2 8-4 6 8Z" />
        <path className="surat" d="M-34-6Q-30-30-20-36-12-46-2-36L4-22Q22-18 42-34 46 4 20 20H-10Q-34 16-34-6Z" />
        <path className="ikon tipis" d="M-4 20V38M12 20V38M-30-24-42-18-30-14M-4 0Q8 10 20-4" />
        <path className="tinta" d="M-20-27a3 3 0 1 0 6 0a3 3 0 1 0-6 0" />
      </g>
      <path className="surat benda" d="M448 388H500L490 408H458Z" />

      <path key={ke} className="rute" d={LETAK[ke].pita} />

      {/* Bebek yang tadi tetap di kandang saat itik ditaruh */}
      <g transform="translate(200 350)">
        <Muncul saat={ke === 3}>
          <path className="surat" d="M-68-24H68V24H-68Z" />
          <path className="ikon sedang" transform="translate(0 12) scale(.750)" d={tulisan('bebek', -67)} />
        </Muncul>
      </g>
      <g className="g-kartu" style={{ transform: `translate(${x}px, ${y}px)` }}>
        <Muncul saat={ke !== 3}><Dicari kata="bebek" lebar={134} s={0.76} /></Muncul>
        <Muncul saat={ke === 3}><Dicari kata="itik" lebar={63} s={0.76} /></Muncul>
      </g>
    </svg>
  );
}
