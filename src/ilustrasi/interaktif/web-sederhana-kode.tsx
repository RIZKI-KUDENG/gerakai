import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

const BARIS: readonly [number, number, number][] = [
  [90, 450, 112],
  [200, 580, 200],
  [310, 450, 310],
];
const GARIS = ['M-40 0H40', 'M-14 0H14', 'M-28 0H28'];

/** Kode dan undangan berdampingan: mengetuk tulisan di kode mengubah benda di ujung benangnya. */
export default function SamarKode({ aktif, label }: GambarInteraktif) {
  const semua = aktif.every(Boolean);
  return (
    <svg className="panggung kanvas interaktif wo" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V400H0Z" />
      <path className="surat" d="M20 20H250V380H20Z" />
      <path className="kertas" d="M372 20H660V380H372Z" />
      {BARIS.map(([y, x, ty], i) => (
        <g key={y}>
          <path className="ikon" d={`M56 ${y - 12} 44 ${y} 56 ${y + 12}M214 ${y - 12} 226 ${y} 214 ${y + 12}`} />
          <path className={aktif[i] ? 'batas' : 'benang'} d={`M232 ${y}Q310 ${y + 34} ${x - 56} ${ty}`} />
          <g transform={`translate(135 ${y})`}>
            <path className={aktif[i] ? 'surat aksen' : 'surat'} d="M-62-26H62V26H-62Z" />
            <path className={aktif[i] ? 'ikon putih' : 'ikon'} d={GARIS[i]} />
          </g>
        </g>
      ))}
      <g transform="translate(450 112)">
        <circle className="surat" r="54" />
        <path className="ikon" d="M0 0V-38M0-46h.1M46 0h.1M0 46h.1M-46 0h.1" />
        <g className="g-jarum" style={{ transform: `rotate(${aktif[0] ? -60 : -30}deg)` }}>
          <path className="ikon" d="M0 0V-24" />
        </g>
      </g>
      <g transform="translate(580 200)">
        <path className="surat" d="M-54-6 0-56 54-6H42V52H-42V-6Z" />
        <g transform="translate(0 20)">
          <Muncul saat={!aktif[1]}>
            <path className="ikon" d="M-12-20H12L-4 18" />
          </Muncul>
          <Muncul saat={aktif[1]}>
            <path className="ikon" d="M12-8a12 11 0 1 1-24 0a12 11 0 1 1 24 0Q12 14-6 18" />
          </Muncul>
        </g>
      </g>
      <g transform="translate(450 310)">
        <Muncul saat={!aktif[2]}>
          <path className="surat" d="M-54-24H36V24H-54Z" />
          <path className="ikon" d="M36-24a11 24 0 1 1-1 0M-34-24V24M-12-24V24M10-24V24" />
        </Muncul>
        <g transform="scale(2.600)">
          <Muncul saat={aktif[2]}>
            <Ikon nama="payung" kelas="ikon tipis" />
          </Muncul>
        </g>
      </g>
      <g transform="translate(616 330) scale(.560)">
        <g className="g-layang" style={{ transform: `rotate(${semua ? 0 : 20}deg)` }}>
          <Layang />
        </g>
      </g>
    </svg>
  );
}
