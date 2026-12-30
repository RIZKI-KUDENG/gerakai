import type { ReactNode } from 'react';
import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Kepala } from '../potongan';
import './model-llm.css';

const HURUF = {
  S: 'M8 13Q4 9 0 9-8 9-8 16-8 22 0 23 8 24 8 30 8 37 0 37-5 37-9 33',
  M: 'M-10 37V10L0 25 10 10V37',
  L: 'M-7 10V36H8',
};
export type Ukuran = keyof typeof HURUF;

/** Label ukuran model, seperti label baju. Titik `0 0` di lubangnya. */
export function Label({ ukuran }: { ukuran: Ukuran }) {
  return (
    <>
      <path className="surat aksen" d="M-20-2-8-14H8L20-2V46H-20Z" />
      <path className="ikon putih" d={HURUF[ukuran]} />
      <circle className="latar" cy="-4" r="3.500" />
    </>
  );
}

/** Kardus syarat berlakban, 44 x 44, dari pojok kiri atasnya. */
const dus = (...letak: [number, number][]) =>
  letak.map(([x, y]) => `M${x} ${y}h44v44h-44Zm15 0v13h14v-13`).join('');

/** Motor menghadap kanan, `0 0` di jalan, di bawah tengahnya. Dasar muatannya di -92. */
function Motor({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <path className="tinta" d="M-82-24a24 24 0 1 0 48 0a24 24 0 1 0-48 0M42-24a24 24 0 1 0 48 0a24 24 0 1 0-48 0M-92-92H0V-78H-92Z" />
      <path className="kertas" d="M-92-78H-2L6-40H26L38-108H56L78-50 90-44V-36L64-44 48-22H-24Q-30-52-58-52T-90-36Z" />
      <path className="bangku" d="M46-106 30-126H18" />
      <path className="latar" d="M-66-24a8 8 0 1 0 16 0a8 8 0 1 0-16 0M58-24a8 8 0 1 0 16 0a8 8 0 1 0-16 0" />
      <g transform="translate(46 -86) scale(.900)">
        <Label ukuran="S" />
      </g>
    </>
  );
}

/** Motor S sampai duluan, tetapi dari lima kardus dua jatuh di polisi tidur. Pikap L pelan dan utuh. */
export default function AdeganModelLlm() {
  return (
    <CeritaLepas
      kelas="md"
      tinggi={440}
      label="Motor berlabel S mengantar satu kardus dengan cepat, dan itu sudah cukup. Lalu ia membawa lima kardus syarat sekaligus, dan dua jatuh di polisi tidur. Pembaca menghitung dan menyuruh pikap berlabel L. Pikap berjalan lebih pelan, tetapi kelima kardusnya sampai."
      langkah={[
        { judul: 'Kirim', teks: '1 syarat, S cukup.' },
        { judul: 'Tambah', teks: '5 syarat, dua jatuh.' },
        { judul: 'Periksa', teks: 'Kok tinggal tiga?' },
        { judul: 'Ganti', teks: 'L pelan, lima utuh.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V330H0Z" />
      <path className="kayu" d="M0 330H680V440H0Z" />
      <path className="surat benda" d="M232 20H466V196H232Z" />
      <path className="baju" d="M252 196V190Q256 176 290 172H346Q380 176 384 190V196Z" />
      <g transform="translate(314 182) scale(1.100)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>
      <path className="surat kayu" d="M216 192H482V210H216Z" />

      <path className="tinta" d="M36 380Q44 352 72 352H128Q156 352 164 380Z" />
      <path className="latar" d="M62 380 72 352H86L82 380ZM118 380 114 352H128L138 380Z" />

      <g transform="translate(330 372)">
        <g className="g-pikap">
          <g className="g-oleng">
            <path className="surat" d={dus([-144, -110], [-98, -110], [-52, -110], [-122, -154], [-76, -154])} />
            <path className="kertas" d="M-156-78H12V-112H74L104-72H134V-22H-156Z" />
            <path className="latar" d="M26-100H68L88-72H26Z" />
            <path className="tinta" d="M-122-22a26 26 0 1 0 52 0a26 26 0 1 0-52 0M58-22a26 26 0 1 0 52 0a26 26 0 1 0-52 0" />
            <path className="latar" d="M-105-22a9 9 0 1 0 18 0a9 9 0 1 0-18 0M75-22a9 9 0 1 0 18 0a9 9 0 1 0-18 0" />
            <g transform="translate(-10 -72)">
              <Label ukuran="L" />
            </g>
            <g transform="translate(-62 -58)">
              <g className="g-centang-2">
                <Ikon nama="centang" />
              </g>
            </g>
          </g>
        </g>
      </g>

      <g transform="translate(580 372)">
        <g className="g-motor">
          <g className="g-loncat">
            <Motor>
              <path className="surat g-tiga" d={dus([-90, -136], [-46, -136], [-90, -180])} />
              <path className="surat g-dua" d={dus([-46, -180], [-68, -224])} />
            </Motor>
          </g>
        </g>
      </g>

      {/* Kardus pertama ikut motor, lalu pindah ke ambang jendela */}
      <g transform="translate(424 170)">
        <g className="g-satu">
          <path className="surat" d={dus([-22, -22])} />
        </g>
        <g transform="translate(0 -50) scale(1.200)">
          <g className="g-centang-1">
            <Ikon nama="centang" />
          </g>
        </g>
      </g>

      {[-14, 12].map((miring, i) => (
        <g key={miring} transform={`translate(${i ? 184 : 32} 412)`}>
          <g className={`g-jatuh-${i + 1}`}>
            <path className="surat" transform={`rotate(${miring})`} d={dus([-22, -22])} />
          </g>
        </g>
      ))}
    </CeritaLepas>
  );
}
