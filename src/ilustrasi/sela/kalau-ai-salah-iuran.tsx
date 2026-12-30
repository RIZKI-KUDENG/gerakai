import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Layang, Tangan } from '../potongan';
import './kalau-ai-salah-iuran.css';

const BARIS: [number, number][] = [[70, 0], [120, 1], [90, 0], [50, 0], [120, 1], [100, 0]];
const AMPLOP = [0, 1, 2, 3, 5];

/** Meja bendahara RT dari atas: amplop iuran dipasangkan satu per satu ke nama di daftar. */
export default function SelaIuran() {
  return (
    <CeritaLepas
      kelas="ki"
      tinggi={440}
      detik={11}
      label="Daftar iuran dari layang-layang berisi enam baris dengan total 120 ribu. Amplop uang dari kaleng dipasangkan ke tiap nama, dan satu baris tidak punya amplop karena namanya tertulis dua kali. Baris itu dicoret dan totalnya menjadi 100 ribu."
      langkah={[
        { judul: 'AI menjumlah', teks: 'Totalnya 120 ribu.' },
        { judul: 'Cocokkan', teks: 'Satu nama, 1 amplop.' },
        { judul: 'Ketemu', teks: 'Satu nama dobel.' },
        { judul: 'Betulkan', teks: 'Jadi 100 ribu.' },
      ]}
    >
      <path className="kayu" d="M4 2H676V438H4Z" />
      <g transform="translate(560 86)">
        <path className="benang g-benang" d="M0 0Q-130 70-290-44" />
      </g>
      <g transform="translate(560 86)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <path className="kertas" d="M30 14H270V426H30Z" />
      {BARIS.map(([p, j], i) => (
        <g key={i} transform={`translate(70 ${46 + i * 50})`}>
          <g transform="scale(.850)">
            <Ikon nama="orang" />
            {j === 1 && <path className="ikon" d="M-8-18Q0-28 12-20" />}
          </g>
          <path className="ikon" d={`M36 0H${36 + p}`} />
        </g>
      ))}
      <path className="ikon" d="M50 332H250" />
      <path className="surat" d="M94 346H246V412H94Z" />
      <g transform="translate(170 379)">
        <g className="g-salah">
          <path className="ikon" d="M-46-12-36-20V20M-14-12Q-10-21 0-20 14-18 12-6 10 4-14 20H14M32 0a12 20 0 1 0 24 0a12 20 0 1 0-24 0" />
        </g>
        <g className="g-benar">
          <path className="ikon" d="M-46-12-36-20V20M-16 0a12 20 0 1 0 24 0a12 20 0 1 0-24 0M32 0a12 20 0 1 0 24 0a12 20 0 1 0-24 0" />
        </g>
      </g>
      {AMPLOP.map((b, k) => (
        <g key={b} transform={`translate(326 ${46 + b * 50})`}>
          <g className={`g-amplop-${k + 1}`}>
            <path className="surat" d="M-40-20H40V20H-40ZM40-20 0 4-40-20" />
          </g>
        </g>
      ))}
      <path className="surat benda" d="M530 290Q530 272 590 272T650 290V400Q650 418 590 418T530 400Z" />
      <path className="surat benda" d="M530 290Q530 308 590 308T650 290Q650 272 590 272T530 290Z" />
      <g transform="translate(590 356) scale(1.300)">
        <Ikon nama="uang" />
      </g>
      <path className="tinta" d="M566 286H614V293H566Z" />
      <g transform="translate(326 246)">
        <g className="g-kosong">
          <path className="surat putus" d="M-40-20H40V20H-40Z" />
          <g transform="scale(.800)">
            <Ikon nama="tanya" />
          </g>
        </g>
      </g>
      <g transform="translate(46 246)">
        <g className="g-coret">
          <path className="batas" d="M0 0H206" />
        </g>
      </g>
      <g transform="translate(252 246)">
        <g className="g-tangan">
          <path className="surat aksen" d="M0 0 14-16 92-64 104-46 22 0Z" />
          <g transform="translate(66 -36) scale(-.900 .900) rotate(-42)">
            <Tangan pose="jepit" lengan={-16} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
