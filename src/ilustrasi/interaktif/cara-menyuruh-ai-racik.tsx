import type { ReactNode } from 'react';
import type { GambarInteraktif } from '../../bab/tipe';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Empat tempat di gerobak: letak tengah, setengah lebar, setengah tinggi, tulisan, skala huruf. */
const PAPAN: [number, number, number, number, string, number][] = [
  [345, 38, 124, 28, 'untuk arisan', 0.78],
  [248, 280, 44, 28, '3k', 0.9],
  [402, 280, 84, 28, 'terenak', 0.78],
  [596, 150, 58, 36, 'chat', 0.9],
];

function Pembeli({ x, children }: { x: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} 356)`}>
      <circle className="kulit" cy="-116" r="24" />
      <path className="siluet" d="M-34 0V-52Q-32-86 0-86T34-52V0Z" />
      {children}
    </g>
  );
}

/** Gerobak risol polos. Tiap bahan mengisi satu tempat; setelah lengkap, tulisannya jadi dan pembeli datang. */
export default function RacikGerobak({ aktif, label }: GambarInteraktif) {
  const lengkap = aktif.every(Boolean);
  return (
    <svg className="panggung kanvas interaktif ir" viewBox="0 0 680 390" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V356H0Z" />
      <path className="benda" d="M0 356H680V390H0Z" />

      <path className="surat kayu" d="M186 110H198V240H186ZM492 110H504V240H492Z" />
      <path className="surat" d="M198 150H492V240H198Z" />
      <path className="surat kayu" d="M172 74H518L540 112H150Z" />
      {[238, 309, 380, 451].map((x) => (
        <path key={x} className="surat kayu" d={`M${x - 20} 205h40a14 14 0 0 1 0 28h-40a14 14 0 0 1 0-28Z`} />
      ))}
      <path className="bangku" d="M504 252H560" />
      <path className="surat kayu" d="M182 240H508V322H182Z" />
      <path className="tinta" d="M214 326a32 32 0 1 0 64 0a32 32 0 1 0-64 0M412 326a32 32 0 1 0 64 0a32 32 0 1 0-64 0" />
      <path className="latar" d="M236 326a10 10 0 1 0 20 0a10 10 0 1 0-20 0M434 326a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />

      {PAPAN.map(([x, y, w, h, teks, s], i) => (
        <g key={teks} transform={`translate(${x} ${y})`}>
          <Muncul saat={!aktif[i]}>
            <path className="surat putus" d={`M${-w} ${-h}H${w}V${h}H${-w}Z`} />
            <Ikon nama="tanya" />
          </Muncul>
          <Muncul saat={aktif[i]}>
            <path className="surat aksen" d={`M${-w} ${-h}H${w}V${h}H${i === 3 ? `${-w + 34}l-18 20v-20H${-w}` : -w}Z`} />
            <path
              className="ikon putih"
              d={tulisan(teks, -lebarTulisan(teks) / 2)}
              transform={`translate(0 ${12 * s}) scale(${s})`}
            />
            {i === 2 && <path className="rangka" d="M-76 12 76-12" />}
          </Muncul>
        </g>
      ))}

      {/* Lengkap: tulisan jualannya jadi, pembeli datang */}
      <g transform="translate(96 356)">
        <Muncul saat={lengkap}>
          <g transform="translate(-96 -356)">
            <Pembeli x={48} />
            <Pembeli x={126} />
          </g>
        </Muncul>
      </g>
      <g transform="translate(610 356)">
        <Muncul saat={lengkap}>
          <g transform="translate(-610 -356)">
            <Pembeli x={610}>
              <path className="kertas" d="M-62-82H-4V-14H-62Z" />
              <path className="ikon" d="M-50-64H-16M-50-48H-16M-50-32H-30" />
            </Pembeli>
          </g>
        </Muncul>
      </g>
    </svg>
  );
}
