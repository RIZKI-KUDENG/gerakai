import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul, Tangan } from '../potongan';
import '../tokoh.css';

const BENDA: readonly [number, string, string][] = [
  [
    300,
    'M-54-70Q-26-84 0-68 26-84 54-70V0Q26-12 0 2-26-12-54 0Z',
    'M-54-70Q-26-84 0-68 26-84 54-70V0Q26-12 0 2-26-12-54 0ZM0-66V0M-38-50H-18M18-50H38M-38-32H-22',
  ],
  [
    430,
    'M-42-104H42V0H-42Z',
    'M-42-104H42V0H-42ZM-26-80H26M-26-58H26M-26-36H4',
  ],
  [
    566,
    'M-58-74H58V0H-58Z',
    'M-58-74H58V0H-58ZM-58-52H58M34-28h.5',
  ],
];

/** Meja rumah: makin jauh benang diulur, makin besar izin dan akibatnya. */
export default function GeserIzin({ aktif, label }: GambarInteraktif) {
  const n = aktif.filter(Boolean).length;
  const semua = n === aktif.length;
  return (
    <svg className="panggung kanvas interaktif iz" viewBox="0 0 680 360" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V318H0Z" />
      <path className="kayu" d="M0 318H680V338H0ZM40 338H60V360H40ZM620 338H640V360H620Z" />
      <g transform="translate(170 318)">
        <path className="kertas" d="M-34-122H34V0H-34Z" />
        <path className="ikon" d="M-34-122H34V0H-34ZM-34-98H34M-8-12H8M-18-78H18M-18-60H6" />
      </g>
      {BENDA.map(([x, d, garis], i) => (
        <g key={x} transform={`translate(${x} 318)`}>
          <path className={i === 2 ? 'surat kayu' : 'surat'} d={d} />
          <Muncul saat={aktif[i]}>
            <path className={i % 2 ? 'kertas muda' : 'kertas'} d={d} />
          </Muncul>
          <path className="ikon" d={garis} />
        </g>
      ))}
      <g transform="translate(566 214)">
        <g className="g-uang" style={{ transform: aktif[2] ? 'none' : 'translateY(70px) scale(0)' }}>
          <path className="surat" d="M-44-24H44V24H-44Z" />
          <Ikon nama="uang" />
        </g>
      </g>
      <g transform="translate(566 214)">
        <Muncul saat={semua}>
          <g transform="translate(34 14) rotate(-60) scale(.560)">
            <path className="surat aksen" d="M-30-54H30V54H-30Z" />
            <g transform="rotate(60)">
              <Ikon nama="silang" kelas="ikon putih" />
            </g>
          </g>
        </Muncul>
      </g>
      <g transform="translate(44 96)">
        <g className="g-tali" style={{ transform: `scaleX(${(126 + n * 128) / 510})` }}>
          <path className="benang" d="M0 0Q240 34 510 0" />
        </g>
      </g>
      <g transform="translate(170 96) scale(.850)">
        <g className="g-layang" style={{ transform: `translateX(${n * 150}px) rotate(${n * 6}deg)` }}>
          <Layang />
        </g>
      </g>
      <g transform="translate(44 96)">
        <g className="g-tangan" style={{ transform: semua ? 'translate(-10px, 8px) rotate(-10deg)' : 'none' }}>
          <g transform="rotate(-50) scale(.850)">
            <Tangan pose="genggam" lengan={20} />
          </g>
        </g>
      </g>
    </svg>
  );
}
