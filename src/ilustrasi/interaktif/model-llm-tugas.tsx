import type { GambarInteraktif } from '../../bab/tipe';
import { LayangLabel } from '../adegan/model-llm';
import { Ikon } from '../ikon';
import { Kepala, Muncul } from '../potongan';
import '../tokoh.css';

/** Tiap tugas: letak dan miringnya layang-layang S, lalu L. Pagar balkon ada di 506 190. */
const LETAK = [
  [[458, 76, 0], [250, 206, 0]],
  [[458, 76, 0], [104, 230, 0]],
  [[150, 272, 13], [408, 84, 0]],
  [[62, 316, -16], [184, 270, -16]],
];
const BEBAN = ['ayam', 'obrolan', 'rumah'] as const;

/** Dua layang-layang membawa tugas yang sama ke balkon. Yang cocok sampai lebih dulu. */
export default function PilihTugas({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  return (
    <svg className="panggung kanvas interaktif ml" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V372H0Z" />
      <path className="kayu" d="M0 372H680V400H0Z" />
      <path className="benda" d="M540 0H680V372H540Z" />
      <path className="surat" d="M566 20H690V270H566Z" />
      <path className="baju" d="M596 270V212Q600 184 634 182H690V270Z" />
      <g transform="translate(640 186) scale(-1 1)">
        <Kepala />
      </g>

      {(['S', 'L'] as const).map((ukuran, i) => {
        const s = i ? 1.1 : 0.66;
        const [x, y, miring] = LETAK[ke][i];
        const jauh = Math.hypot(506 - x, 190 - y);
        const arah = (Math.atan2(190 - y, 506 - x) * 180) / Math.PI;
        return (
          <g key={ukuran} transform="translate(506 190)">
            <g className="g-arah" style={{ transform: `rotate(${arah}deg)` }}>
              <path className="benang g-tali" d="M0 0H-100" style={{ transform: `scaleX(${jauh / 100})` }} />
              <g
                className="g-jarak"
                style={{ transform: `translateX(${-jauh}px) rotate(${miring - arah}deg)` }}
              >
                <path className="benang" d={`M0 ${64 * s}v14`} />
                <LayangLabel ukuran={ukuran} s={s} />
                {BEBAN.map((ikon, b) => (
                  <g key={ikon} transform={`translate(0 ${64 * s + 34})`}>
                    <Muncul saat={ke === b}>
                      <path
                        className="surat"
                        d={b === 2 ? 'M-78-22H78V22H-78ZM-26-22V22M26-22V22' : 'M-28-22H28V22H-28Z'}
                      />
                      {(b === 2 ? [-52, 0, 52] : [0]).map((dx) => (
                        <g key={dx} transform={`translate(${dx} 0) scale(.850)`}>
                          <Ikon nama={ikon} />
                        </g>
                      ))}
                    </Muncul>
                  </g>
                ))}
              </g>
            </g>
          </g>
        );
      })}

      <path className="surat kayu" d="M500 184H690V200H500ZM500 262H690V282H500Z" />
      <path className="bangku" d="M514 203V259M548 203V259M582 203V259M616 203V259M650 203V259" />

      {/* Apotek: tempat bertanya soal obat, menghalangi keduanya */}
      <g transform="translate(364 372)">
        <Muncul saat={ke === 3}>
          <path className="surat" d="M-70-132H70V0H-70ZM-24-226H24V-178H-24Z" />
          <path className="surat kayu" d="M-86-132-66-168H66L86-132ZM-8-178H8V-168H-8ZM-50-96H-4V0H-50Z" />
          <path className="surat benda" d="M14-96H56V-52H14Z" />
          <path className="ikon" d="M0-216V-188M-14-202H14M-14-48v.1" />
        </Muncul>
      </g>
    </svg>
  );
}
