import { Label, type Ukuran } from '../adegan/model-llm';
import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { JariJepit, Tangan } from '../potongan';
import './model-llm-ganti.css';

/** Tiga jawaban di obrolan yang sama, masing-masing dengan label model yang menjawabnya. */
const JAWABAN: [Ukuran, number][] = [
  ['L', 120],
  ['S', 218],
  ['L', 314],
];

/** Ponsel dan aplikasinya tetap; yang berganti label modelnya, lalu panjang jawabannya. */
export default function SelaModelLlmGanti() {
  return (
    <CeritaLepas
      kelas="mg"
      tinggi={414}
      label="Di satu aplikasi obrolan, model berlabel L menjawab lengkap. Bilah jatahnya habis, labelnya berganti menjadi S, dan jawaban berikutnya pendek. Pembaca menemukan label itu di atas obrolan. Setelah jatahnya kembali, ia membuka pilihan model dan memilih L lagi, lalu jawabannya kembali lengkap."
      langkah={[
        { judul: 'Tanya', teks: 'L menjawab lengkap.' },
        { judul: 'Jatah habis', teks: 'Labelnya jadi S.' },
        { judul: 'Periksa', teks: 'Kok jadi pendek?' },
        { judul: 'Pilih lagi', teks: 'Jatahnya kembali.' },
      ]}
    >
      <path className="kayu" d="M0 0H680V414H0Z" />
      <g transform="translate(88 340)">
        <g className="g-tangan">
          <JariJepit />
        </g>
      </g>
      <path className="surat benda" d="M116 10H584Q604 10 604 30V440H96V30Q96 10 116 10Z" />
      <path className="latar" d="M108 104H592V440H108Z" />
      <path className="surat" d="M222 40H578V72H222Z" />
      <path className="tinta g-jatah" d="M228 46H572V66H228Z" />
      <g transform="translate(160 38) scale(1.150)">
        <g className="g-cek">
          <g className="g-label-1">
            <Label ukuran="L" />
          </g>
          <g className="g-label-2">
            <Label ukuran="S" />
          </g>
        </g>
      </g>

      {JAWABAN.map(([ukuran, y], i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <g className={`g-tanya-${i + 1}`}>
            <path className="surat" d="M518 0H578V50H518Z" />
            <g transform="translate(548 25)">
              <Ikon nama="tanya" />
            </g>
          </g>
          <g className={`g-jawab-${i + 1}`}>
            <g transform="translate(150 16)">
              <Label ukuran={ukuran} />
            </g>
            <path className="kertas" d={ukuran === 'L' ? 'M188 2H496V84H188Z' : 'M188 2H258V62H188Z'} />
            {(ukuran === 'L' ? (['telur', 'ayam', 'sayur'] as const) : (['telur'] as const)).map((ikon, n) => (
              <g key={ikon} transform={`translate(${223 + n * 100} 32)`}>
                <Ikon nama={ikon} />
              </g>
            ))}
            {ukuran === 'L' && <path className="ikon" d="M206 68H240M306 68H340M406 68H440M262 32H282M362 32H382M462 32H478" />}
          </g>
        </g>
      ))}

      <g transform="translate(160 96)">
        <g className="g-menu">
          <path className="surat" d="M-42 0H110V80H-42Z" />
          <g transform="translate(0 24)">
            <Label ukuran="L" />
          </g>
          <g transform="translate(70 24)">
            <Label ukuran="S" />
          </g>
        </g>
      </g>
      <g transform="translate(88 340)">
        <g className="g-tangan">
          <Tangan pose="jepit" />
        </g>
      </g>
    </CeritaLepas>
  );
}
