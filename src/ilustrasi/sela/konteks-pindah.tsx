import { CeritaLepas } from '../KerangkaCerita';
import { Catatan, Syarat } from '../adegan/konteks';
import { Ikon } from '../ikon';
import { JariJepit, Layang, Tangan } from '../potongan';
import './konteks-pindah.css';

/** Kertas di jendela lama, sesudah syarat pembaca. */
const LAMA = ['kalender', 'warga', 'ayam', 'kursi', 'uang'] as const;

/** Ringkasan diperiksa dulu, dilengkapi, baru ditempel di jendela yang masih kosong. */
export default function SelaKonteksPindah() {
  return (
    <CeritaLepas
      kelas="kb"
      tinggi={420}
      label="Jendela lama penuh kertas. AI membuat satu lembar ringkasan, tetapi syarat jangan pedas tidak ada di dalamnya. Pembaca menempelkan syarat itu, lalu memindahkan lembarnya ke jendela baru yang masih lega."
      langkah={[
        { judul: 'Minta', teks: 'Ringkas obrolannya.' },
        { judul: 'Periksa', teks: 'Syaratnya hilang.' },
        { judul: 'Tambahkan', teks: 'Jangan pedas.' },
        { judul: 'Pindah', teks: 'Ke obrolan baru.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V420H0Z" />
      <path className="benda" d="M20 26H278V332H20ZM402 26H660V332H402Z" />

      {/* Di luar rumah, jadi tertutup tembok saat menyeberang ke jendela sebelah */}
      <g transform="translate(369 368)">
        <g className="g-benang">
          <path className="benang" d="M0 0Q96-133 166-286" />
          <g transform="translate(166 -286)">
            <g className="g-tegak">
              <g transform="scale(.660)">
                <Layang />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* Tembok dan kusen berlubang di kacanya */}
      <path className="dinding" d="M0 0H680V344H0ZM20 26V332H278V26ZM402 26V332H660V26Z" />
      <path
        className="surat kayu"
        d="M14 20H284V338H14ZM28 34V324H270V34ZM396 20H666V338H396ZM410 34V324H652V34Z"
      />
      <path className="surat kayu" d="M-9 336H689V350H-9Z" />

      <g transform="translate(70 182) rotate(-4)">
        <Syarat s={0.82} />
      </g>
      {LAMA.map((ikon, i) => (
        <g
          key={ikon}
          transform={`translate(${70 + ((i + 1) % 3) * 79} ${i < 2 ? 182 : 274}) rotate(${[3, -2, 2, -3, 4][i]})`}
        >
          <Catatan ikon={ikon} ai={i % 2 === 0} s={0.82} />
        </g>
      ))}

      <g transform="translate(374 360) rotate(-52) scale(.900)">
        <Tangan pose="genggam" lengan={10} />
      </g>

      <g transform="translate(456 264)">
        <g className="g-tangan">
          <JariJepit />
        </g>
      </g>
      {/* Lembar ringkasan, titik 0 0 di tepi kirinya */}
      <g transform="translate(456 224)">
        <g className="g-lembar">
          <path className="kertas" d="M0-90H150V90H0Z" />
          <g transform="translate(32 -62)">
            <Ikon nama="kalender" />
          </g>
          <g transform="translate(32 -16)">
            <Ikon nama="warga" />
          </g>
          <path className="ikon" d="M64-62H130M64-16H130" />
          <g transform="translate(75 46)">
            <path className="goresan putus g-kosong" d="M-36-36H36V36H-36Z" />
            <g className="g-salin">
              <Syarat s={0.82} />
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(456 264)">
        <g className="g-tangan">
          <g transform="rotate(-20)">
            <Tangan pose="jepit" lengan={-8} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
