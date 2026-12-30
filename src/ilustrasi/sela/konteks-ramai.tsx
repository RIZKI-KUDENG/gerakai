import type { CSSProperties } from 'react';
import { CeritaLepas } from '../KerangkaCerita';
import { Layang, Tangan } from '../potongan';
import './konteks-ramai.css';

/** Kiri dan kanan dalam satu path, supaya teras yang ramai tetap ringan. */
const sepasang = (d: (x: number) => string) => d(-19) + d(19);
const SOL = sepasang((x) => `M${x}-44c13 0 18 12 16 30-2 14-2 24-2 38 0 14-5 20-14 20s-14-6-14-20c0-14 0-24-2-38-2-18 3-30 16-30Z`);
const TALI = sepasang((x) => `M${x - 13} 6q3-20 13-30 10 10 13 30`);

/** Sepasang sandal jepit dilihat dari atas. `punya` = sandal pembaca. */
function Sandal({ warna = 'surat kayu', punya }: { warna?: string; punya?: boolean }) {
  return (
    <>
      <path className={punya ? 'surat aksen' : warna} d={SOL} />
      <path className={punya ? 'ikon putih' : 'ikon'} d={TALI} />
    </>
  );
}

const WARNA = ['surat kayu', 'surat benda', 'surat'];
/** Sandal tamu: letak, miring, lalu warnanya. Datang dan pergi satu per satu. */
const TAMU = [
  [516, 254, 8, 0],
  [512, 300, 14, 2],
  [420, 374, 20, 0],
  [636, 258, -10, 1],
  [290, 364, -20, 2],
  [500, 358, -8, 1],
  [578, 244, 18, 1],
  [644, 364, 16, 0],
];

/** Sandal di teras: masih ada di sana, tapi terlewat karena terlalu ramai. */
export default function SelaKonteksRamai() {
  return (
    <CeritaLepas
      kelas="kd"
      tinggi={420}
      detik={9}
      label="Di teras baru ada tiga pasang sandal, dan layang-layang langsung menemukan milik pembaca. Setelah tamu ramai, ia mengambil yang salah, padahal sandal pembaca masih ada di antaranya. Begitu sandal lain dipinggirkan, yang benar langsung terambil."
      langkah={[
        { judul: 'Cari', teks: 'Baru tiga pasang.' },
        { judul: 'Ramai', teks: 'Salah ambil.' },
        { judul: 'Periksa', teks: 'Padahal masih ada.' },
        { judul: 'Kurangi', teks: 'Langsung ketemu.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V190H0Z" />
      <path className="kayu" d="M0 190H680V206H0Z" />
      <path className="tanah" d="M0 206H680V420H0Z" />
      <path
        className="surat kayu"
        d="M40 20H180V190H40ZM58 40H100V104H58ZM120 40H162V104H120ZM58 122H100V172H58ZM120 122H162V172H120Z"
      />
      <circle className="tinta" cx="110" cy="112" r="5" />

      <g transform="translate(340 370) rotate(-8)">
        <Sandal warna="surat benda" />
      </g>
      <g transform="translate(566 332) rotate(10)">
        <Sandal warna="surat" />
      </g>
      <g transform="translate(446 296)">
        <g className="g-punya">
          <g transform="rotate(-10)">
            <Sandal punya />
          </g>
        </g>
      </g>
      {TAMU.map(([x, y, miring, warna], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="g-tamu" style={{ '--ke': i } as CSSProperties}>
            <g transform={`rotate(${miring})`}>
              <Sandal warna={WARNA[warna]} />
            </g>
          </g>
        </g>
      ))}
      <g transform="translate(372 238)">
        <g className="g-salah">
          <g transform="rotate(8)">
            <Sandal warna="surat benda" />
          </g>
        </g>
      </g>

      {/* Benang dan layang-layang berputar di tangan; yang tergantung selalu tegak di bawahnya */}
      <g transform="translate(92 356)">
        <g className="g-arah">
          <path className="benang g-benang" d="M0 0H100" />
          <g className="g-jarak">
            <path className="benang" d="M0 60Q-8 82 10 108" />
            <Layang />
            <g transform="translate(10 150)">
              <g className="g-dapat">
                <g transform="rotate(-10)">
                  <Sandal punya />
                </g>
              </g>
              <g className="g-keliru">
                <g transform="rotate(8)">
                  <Sandal warna="surat benda" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(97 348) rotate(-52) scale(.900)">
        <Tangan pose="genggam" lengan={10} />
      </g>
    </CeritaLepas>
  );
}
