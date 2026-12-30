import { CeritaLepas } from '../KerangkaCerita';
import { Ikon, type NamaIkon } from '../ikon';
import { JariJepit, Kepala, Layang, Tangan } from '../potongan';
import './ai-itu-apa.css';

const TUMPUK: readonly [NamaIkon, number, number][] = [
  ['sendok', 66, 8],
  ['garpu', 176, 5],
  ['sumpit', 286, 2],
];

/** Warung mi: layang-layang memilih sendok dari tumpukan tertinggi, kamu menggantinya dengan sumpit. */
export default function AdeganAiItuApa() {
  return (
    <CeritaLepas
      kelas="ai"
      tinggi={420}
      detik={9}
      label="Seseorang menunggu di meja warung mi. Di meja ada tiga tumpukan contoh: sendok paling tinggi, garpu sedang, sumpit paling pendek. Layang-layang mengambil sendok dari tumpukan tertinggi dan menaruhnya di atas mi, sampai orang itu kaget. Ia menggantinya sendiri dengan sumpit."
      langkah={[
        { judul: 'Banyak contoh', teks: 'Sendok terbanyak.' },
        { judul: 'AI menebak', teks: 'Ambil yang itu saja.' },
        { judul: 'Kamu menilai', teks: 'Buat mi, ya sumpit.' },
      ]}
    >
      <path className="dinding" d="M0 24H680V360H0Z" />
      <path className="kayu" d="M0 0H680V24H0Z" />
      <path className="baju" d="M512 370V312Q520 272 562 262H616Q660 270 676 312V370Z" />
      <g transform="translate(592 262) scale(-1.100 1.100)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>
      {TUMPUK.map(([ikon, x, t], i) => (
        <g key={ikon} transform={`translate(${x} 351)`}>
          <g className={`g-tumpuk-${i + 1}`}>
            <path
              className="surat"
              d={Array.from({ length: t }, (_, k) => `M-46 ${-26 * k}V${-26 * k - 26}H46V${-26 * k}Z`).join('')}
            />
            <g transform={`translate(0 ${-26 * t - 30}) scale(1.300)`}>
              <Ikon nama={ikon} />
            </g>
          </g>
        </g>
      ))}
      <g transform="translate(450 351)">
        <path className="garis" d="M-52-66Q-40-92-24-66T8-66 40-66 58-66M-30-70Q-14-96 2-70T40-70" />
        <path className="surat benda" d="M-78-62H78Q74 0 34 0H-34Q-74 0-78-62Z" />
        <path className="garis" d="M-68-42H68" />
      </g>
      <g transform="translate(450 236)">
        <g className="g-sendok">
          <path className="kertas" d="M-40-42H40V42H-40Z" />
          <g transform="scale(1.500)">
            <Ikon nama="sendok" />
          </g>
        </g>
      </g>
      <g transform="translate(430 74)">
        <g className="g-layang">
          <path className="benang g-benang" d="M0 0Q150 10 640-60" />
          <Layang />
        </g>
      </g>
      <g transform="translate(488 232)">
        <g className="g-jari">
          <g transform="scale(-.800 .800) rotate(-36)">
            <JariJepit />
          </g>
        </g>
      </g>
      <g transform="translate(450 236)">
        <g className="g-sumpit">
          <path className="surat aksen" d="M-40-42H40V42H-40Z" />
          <g transform="scale(1.500)">
            <Ikon nama="sumpit" kelas="ikon putih" />
          </g>
        </g>
      </g>
      <g transform="translate(488 232)">
        <g className="g-tangan">
          <g transform="scale(-.800 .800) rotate(-36)">
            <Tangan pose="jepit" lengan={-10} />
          </g>
        </g>
      </g>
      <path className="kayu" d="M0 350H680V368H0Z" />
      <path className="benda" d="M0 368H680V420H0Z" />
    </CeritaLepas>
  );
}
