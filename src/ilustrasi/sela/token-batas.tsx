import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Layang, Tangan } from '../potongan';
import './token-batas.css';

/** Langkah resep: letak di ekor, lalu gambarnya. Dua yang terakhir baru muncul di ekor kedua. */
const RESEP: [number, number, string][] = [
  [150, 156, 'M-28-6H28L20 26H-20ZM-14-6-4-28M14-6 4-28M-8 6v10M8 6v10'],
  [306, 156, 'M-30 4H30Q26 28 0 28T-30 4ZM-20-28H6L2-8H-16ZM12-22 26-28'],
  [462, 156, 'M-32 12a11 11 0 1 0 22 0a11 11 0 1 0-22 0M10 12a11 11 0 1 0 22 0a11 11 0 1 0-22 0M-11-12a11 11 0 1 0 22 0a11 11 0 1 0-22 0'],
  [150, 286, 'M-26-4H26V24H-26ZM-38 4H-26M26 4H38M-10-12q-5-6 0-12M10-12q-5-6 0-12'],
  [306, 286, 'M-32 2H32Q28 28 0 28T-32 2ZM-22-6a8 8 0 1 1 15 0M-7-6a8 8 0 1 1 15 0M8-6a8 8 0 1 1 15 0'],
];

/** Balasan tergantung di ekor layang-layang. Ekornya habis sebelum resepnya selesai. */
export default function SelaTokenBatas() {
  return (
    <CeritaLepas
      kelas="tt"
      tinggi={420}
      detik={9}
      label="Resep cilok tergantung di ekor layang-layang: belanja, adonan, lalu dibulatkan. Ekornya habis sebelum resepnya selesai. Pembaca mengirim surat lanjutkan, lalu ekor kedua terbentang dengan langkah merebus dan menyajikan."
      langkah={[
        { judul: 'AI menulis', teks: 'Resep cilok.' },
        { judul: 'Berhenti', teks: 'Ekornya penuh.' },
        { judul: 'Periksa', teks: 'Kok belum matang?' },
        { judul: 'Lanjutkan', teks: 'Dari langkah ini.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V396H0Z" />
      <path className="tanah" d="M0 396H680V420H0Z" />
      <path className="surat kayu" d="M612 40H634V396H612Z" />
      <path className="goresan" d="M612 118H634M612 210H634M612 302H634" />

      <g transform="translate(84 132)">
        <path className="benang ekor g-ekor-1" d="M0 0Q30 20 66 20H538" />
      </g>
      <g transform="translate(84 132)">
        <path className="benang ekor g-ekor-2" d="M0 0Q14 150 66 150H400" />
      </g>

      <g className="g-kurang">
        <path className="goresan putus" d="M150 286h138v96h-138ZM306 286h138v96h-138Z" />
        {[219, 375].map((x) => (
          <g key={x} transform={`translate(${x} 334) scale(1.600)`}>
            <Ikon nama="tanya" kelas="ikon sedang" />
          </g>
        ))}
      </g>
      {RESEP.map(([x, y, gambar], i) => (
        <g key={gambar} transform={`translate(${x + 69} ${y})`}>
          <g className={`g-resep-${i + 1}`}>
            <path className={i % 2 ? 'kertas muda' : 'kertas'} d="M-69 0H69V96H-69Z" />
            <g transform="translate(0 48)">
              <path className="ikon sedang" d={gambar} />
            </g>
          </g>
        </g>
      ))}
      <circle className="tinta g-titik" cx="470" cy="371" r="11" />

      <g transform="translate(66 372)">
        <path className="benang g-benang" d="M0 0Q-14-150 18-304" />
      </g>
      <g transform="translate(60 200)">
        <g className="g-surat">
          <path className="surat aksen" d="M-36-26H36V26H-36Z" />
          <path className="ikon putih" d="M-18 0H16M4-12 17 0 4 12" />
        </g>
      </g>
      <g transform="translate(84 68)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <g transform="translate(66 372)">
        <g className="g-tangan">
          <g transform="translate(5 -8) rotate(-52) scale(.800)">
            <Tangan pose="genggam" lengan={10} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
