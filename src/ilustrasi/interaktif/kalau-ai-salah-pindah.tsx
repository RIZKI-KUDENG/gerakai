import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon, type NamaIkon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

const BARANG: readonly [NamaIkon, number, number, number][] = [
  ['bendera', 60, 250, -16],
  ['centang', 150, 226, 10],
  ['silang', 236, 252, -8],
  ['berkas', 296, 214, 14],
];

/** Pindahan kos: pilih bekal berguna ke kardus, tinggalkan benang kusut dan kertas remuk. */
export default function RacikPindah({ aktif, label }: GambarInteraktif) {
  const n = aktif.filter(Boolean).length;
  const semua = n === aktif.length;
  return (
    <svg className="panggung kanvas interaktif kp" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V382H0Z" />
      <path className="tanah" d="M0 382H680V392H0Z" />
      <path className="benang" d={semua ? 'M520 96Q600 180 560 250' : 'M140 110Q60 190 130 300'} />
      <path className="kusut" d="M40 374C20 300 110 270 120 330S40 390 90 300 220 270 190 340 90 400 150 310 280 280 250 350 150 380 200 330 290 330 280 374" />
      <path className="surat" d="M20 382 30 348 58 356 72 340 84 382ZM214 382 226 352 246 362 262 346 282 382Z" />
      <path className="coret" d="M38 356 64 378M64 356 38 378M234 360 260 380M260 360 234 380" />
      <path className="surat" d="M400 262 372 232M640 262 668 232" />
      {BARANG.map(([ikon, x, y, sudut], i) => (
        <g key={ikon} transform={`translate(${430 + i * 60} 236)`}>
          <g
            className="g-barang"
            style={{ transform: aktif[i] ? 'none' : `translate(${x - 430 - i * 60}px, ${y - 236}px) rotate(${sudut}deg)` }}
          >
            <path className={i % 2 ? 'kertas muda' : 'kertas'} d="M-28-44H28V44H-28Z" />
            <g transform="translate(0 -12)">
              <Ikon nama={ikon} />
            </g>
          </g>
        </g>
      ))}
      <path className="surat kayu" d="M400 262H640V382H400Z" />
      <g transform="translate(520 262)">
        <Muncul saat={semua}>
          <path className="surat aksen" d="M-20 0H20V120H-20Z" />
        </Muncul>
      </g>
      <g transform="translate(140 110)">
        <g className="g-layang" style={{ transform: semua ? 'translate(380px, -20px)' : `rotate(${28 - n * 5}deg)` }}>
          <Layang />
        </g>
      </g>
    </svg>
  );
}
