import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon, type NamaIkon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

const HAL: NamaIkon[] = ['warga', 'jam', 'rumah', 'sapu'];

/** Pengumuman AI dan balasan warga: tiap keterangan yang jelas menghapus satu pertanyaan. */
export default function GeserGrup({ aktif, label }: GambarInteraktif) {
  const jumlah = aktif.filter(Boolean).length;
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 370" role="img" aria-label={label}>
      <path className="benang" d="M84 66Q20 170 -10 330M84 66Q150 92 186 132" />
      <g transform="translate(84 66) scale(.950)">
        <g className="g-putar" style={{ transform: `rotate(${64 - jumlah * 18}deg)` }}>
          <Layang />
        </g>
      </g>

      {/* Pengumuman buatan AI */}
      <path className="kertas" d="M36 128H336V324H96L64 354V324H36Z" />
      {HAL.map((hal, i) => (
        <g key={hal} transform={`translate(${112 + (i % 2) * 148} ${178 + (i >> 1) * 94})`}>
          <path className="kertas muda" d="M-58-36H58V36H-58Z" />
          <g transform="scale(1.500)">
            <Muncul saat={aktif[i]}>
              <Ikon nama={hal} />
            </Muncul>
          </g>
        </g>
      ))}

      {/* Balasan warga */}
      {HAL.map((hal, i) => (
        <g key={hal} transform={`translate(${i % 2 ? 536 : 512} ${50 + i * 90})`}>
          <path className="tanah" d="M-106-34H106V34H-78L-106 48Z" />
          <g transform="translate(-52 0) scale(1.300)">
            <Ikon nama={hal} />
          </g>
          <g transform="translate(44 0) scale(1.500)">
            <Muncul saat={!aktif[i]}>
              <Ikon nama="tanya" />
            </Muncul>
            <Muncul saat={aktif[i]}>
              <Ikon nama="centang" />
            </Muncul>
          </g>
        </g>
      ))}
    </svg>
  );
}
