import { useRef, type CSSProperties } from 'react';
import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon, type NamaIkon } from '../ikon';
import { Bendera, Panggung, Surat } from '../Panggung';
import { Muncul } from '../potongan';
import '../tokoh.css';
import './cara-menyuruh-ai-racik.css';

const HASIL: NamaIkon[] = ['warga', 'uang', 'silang', 'obrolan'];
const URUTAN = [1, 2, 3, 4] as const;

/** Tiap bahan mengubah satu bendera "?" dan mengangkat layang-layang sedikit lebih tinggi. */
export default function RacikBendera({ aktif, label }: GambarInteraktif) {
  const ref = useRef<SVGSVGElement | null>(null);
  const jumlah = aktif.filter(Boolean).length;
  return (
    <div
      className={`interaktif ir${jumlah === aktif.length ? ' lengkap' : ''}`}
      // Sudut benang di layar: 0 derajat (rendah) sampai -40 (tinggi).
      style={{ '--sudut': `${152 - jumlah * 10}deg` } as CSSProperties}
    >
      <Panggung
        refPanggung={ref}
        label={label}
        tangan={
          <g className="g-jempol">
            <path className="jari" d="M0-10-2-25" />
          </g>
        }
        surat={
          <Surat ke={1} kelas="surat surat-racik">
            {[-2, 6, 14].map((y, i) => (
              <g key={y} transform={`translate(137 ${y})`}>
                <Muncul saat={jumlah > i}>
                  <path className="goresan-racik" d="M-17 0H17" />
                </Muncul>
              </g>
            ))}
          </Surat>
        }
        bendera={URUTAN.map((ke) => (
          <Bendera key={ke} ke={ke} kelas="g-bendera">
            <g transform="translate(0 23) scale(.900)">
              <Muncul saat={!aktif[ke - 1]}>
                <Ikon nama="tanya" />
              </Muncul>
              <Muncul saat={aktif[ke - 1]}>
                <Ikon nama={HASIL[ke - 1]} />
              </Muncul>
            </g>
          </Bendera>
        ))}
      />
    </div>
  );
}
