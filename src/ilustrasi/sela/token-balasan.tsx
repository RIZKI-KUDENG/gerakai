import { CeritaLepas } from '../KerangkaCerita';
import { Layang, Tangan } from '../potongan';
import './token-balasan.css';

/** Beberapa keping 40 x 22 berjajar, mulai dari `0 0`. */
const jajar = (banyak: number) =>
  Array.from({ length: banyak }, (_, i) => `M${i * 45}-11h40v22h-40Z`).join('');
const isi = (banyak: number) =>
  Array.from({ length: banyak }, (_, i) => `M${i * 45 + 11} 0h18`).join('');

/** Garis hitungan di papan. */
const turus = (banyak: number) =>
  Array.from({ length: banyak }, (_, i) => `M${i * 20} 0v28`).join('');

/** Pintu putar di tengah benang: yang pergi dan yang pulang dicatat di papan yang sama. */
export default function SelaTokenBalasan() {
  return (
    <CeritaLepas
      kelas="tb"
      tinggi={410}
      label="Tiga keping tulisan naik melewati pintu putar dan dicatat di papan. Balasannya turun lewat pintu yang sama, tiga demi tiga, sampai papan penuh. Di obrolan baru, pembaca meminta dua kalimat saja, dan catatannya jauh lebih pendek."
      langkah={[
        { judul: 'Kirim', teks: 'Ceritakan cilok.' },
        { judul: 'AI membalas', teks: 'Semua ikut dihitung.' },
        { judul: 'Periksa', teks: 'Papannya penuh.' },
        { judul: 'Batasi', teks: 'Dua kalimat saja.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V380H0Z" />
      <path className="kayu" d="M0 380H680V410H0ZM488 18H668V204H488Z" />
      <path className="tinta" d="M500 30H656V192H500Z" />

      <g transform="translate(528 48)">
        <path className="batas turus g-catat-1" d={turus(3)} />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${528 + (i % 2) * 60} ${98 + (i >> 1) * 48})`}>
          <path className={`rute turus g-hitung-${i + 1}`} d={turus(3)} />
        </g>
      ))}
      {/* Obrolan baru, papan baru */}
      <g transform="translate(488 218)">
        <g className="g-papan">
          <path className="kayu" d="M0 0H180V140H0Z" />
          <path className="tinta" d="M12 12H168V128H12Z" />
          <g transform="translate(40 30)">
            <path className="batas turus g-catat-2" d={turus(4)} />
          </g>
          <g transform="translate(40 80)">
            <path className="rute turus g-hitung-5" d={turus(3)} />
          </g>
        </g>
      </g>

      <g transform="translate(84 322) rotate(-35)">
        <path className="benang g-benang" d="M0 0Q205 16 410 0" />
      </g>

      {/* Pintu putar; satu lengan selalu melintang di jalur benang */}
      <path className="surat kayu" d="M292 236H316V380H292Z" />
      <g transform="translate(304 232)">
        <g className="g-pintu">
          <path className="bangku" d="M0 0-32-46M0 0 56 5M0 0-24 51" />
        </g>
        <circle className="surat" r="11" />
      </g>

      <g transform="translate(84 322) rotate(-35)">
        <g className="g-kirim-1">
          <path className="surat aksen" d={jajar(3)} />
          <path className="ikon putih" d={isi(3)} />
        </g>
        <g className="g-kirim-2">
          <path className="surat aksen" d={jajar(4)} />
          <path className="ikon putih" d={isi(4)} />
        </g>
      </g>

      <g className="g-tumpuk">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${132 + (i % 2) * 6} ${367 - i * 24})`}>
            <g className={`g-balas-${i + 1}`}>
              <path className={i % 2 ? 'kertas muda' : 'kertas'} d={jajar(3)} />
              <path className="garis" d={isi(3)} />
            </g>
          </g>
        ))}
      </g>
      <g transform="translate(132 367)">
        <g className="g-balas-5">
          <path className="kertas" d={jajar(3)} />
          <path className="garis" d={isi(3)} />
        </g>
      </g>

      <g transform="translate(420 87)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <g transform="translate(84 322)">
        <g className="g-tangan">
          <path className="benang" d="M-10 0Q-38 8-46 42" />
          <g transform="translate(9 -4) rotate(-66) scale(.880)">
            <Tangan pose="genggam" lengan={24} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
