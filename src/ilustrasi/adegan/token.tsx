import { lebarTulisan, tulisan } from '../huruf';
import { CeritaLepas } from '../KerangkaCerita';
import { Kepala } from '../potongan';
import './token.css';

/** Tiap irisan: tulisannya, lalu jarak dari tepi kiri dan kanan. Di antara dua kata jaraknya lebar. */
const IRISAN: [string, number, number][] = [
  ['Aku', 14, 20],
  ['mau', 20, 20],
  ['cil', 20, 7],
  ['ok', 8, 14],
];
const SKALA = 1.15;
const CELAH = 24;

let kiri = 85;
const POTONGAN = IRISAN.map(([teks, awal, akhir]) => {
  const lebar = awal + lebarTulisan(teks) + akhir;
  const x = kiri;
  kiri += lebar * SKALA + CELAH;
  return { teks, awal, lebar, x };
});

/** Lontong bertulisan diiris pisau kuning. Kata terakhir ikut terbelah. */
export default function AdeganToken() {
  return (
    <CeritaLepas
      kelas="tk"
      tinggi={450}
      label="Lontong bertulisan Aku mau cilok diiris pisau. Aku dan mau tetap utuh, tetapi cilok terbelah menjadi cil dan ok. Setelah dihitung, tiga kata itu menjadi empat token."
      langkah={[
        { judul: 'Tulis', teks: 'Aku mau cilok.' },
        { judul: 'AI mengiris', teks: '"Aku", lalu "mau".' },
        { judul: 'Lho', teks: '"Cilok" terbelah.' },
        { judul: 'Hitung', teks: '3 kata, 4 token.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V262H0Z" />
      <path className="baju" d="M18 270V260Q22 220 68 214H146Q190 220 194 260V270Z" />
      <g transform="translate(104 226) scale(1.250)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>
      <path className="surat benda" d="M-9 262H689V459H-9Z" />

      <g className="g-lontong">
        {POTONGAN.map(({ teks, awal, lebar, x }, i) => (
          <g key={teks} transform={`translate(${x} 348) scale(${SKALA})`}>
            <g className={`g-iris-${i + 1}`}>
              {/* Daun masih membungkus kedua ujung, disemat lidi */}
              {i === 0 && <path className="surat kayu" d="M2-52H-30L-42-40V4L-30 16H2ZM-18-62V26M-30-34H-42M-30-18H-42M-30-2H-42" />}
              {i === 3 ? (
                <path className="surat kayu" d={`M${lebar - 2}-52h32l12 12v44l-12 12h-32ZM${lebar + 18}-62v88M${lebar + 30}-34h12m-12 16h12m-12 16h12`} />
              ) : (
                <ellipse className="surat" cx={lebar} cy="-18" rx="4" ry="34" />
              )}
              <path className="latar" d={`M0-52q-8 34 0 68H${lebar}V-52Z`} />
              <path className="goresan" d={`M0-52H${lebar}M0 16H${lebar}`} />
              <path className={`goresan g-tepi-${i}`} d="M0-52q-8 34 0 68" />
              <path className="batas huruf" d={tulisan(teks, awal)} />
            </g>
          </g>
        ))}
      </g>
      {POTONGAN.map(({ teks, lebar, x }, i) => (
        <g key={teks} transform={`translate(${x + (lebar * SKALA) / 2} 412)`}>
          <g className={`g-angka-${i + 1}`}>
            <path className="ikon" d={tulisan(`${i + 1}`, -lebarTulisan(`${i + 1}`) / 2)} transform="translate(0 18)" />
          </g>
        </g>
      ))}

      {/* Pisau, titik 0 0 di ujungnya; awal dan akhirnya tergantung di paku */}
      <path className="bangku" d="M600 24V34" />
      <g transform="translate(600 226)">
        <g className="g-pisau">
          <path className="kertas" d="M12 0Q-20-30-20-70V-116H12Z" />
          <path className="kertas muda" d="M-14-116H8V-192H-14Z" />
          <path className="goresan" d="M-20-116H12M-3-136v.1M-3-160v.1" />
          <circle className="latar" cx="-3" cy="-183" r="5" />
        </g>
      </g>
    </CeritaLepas>
  );
}
