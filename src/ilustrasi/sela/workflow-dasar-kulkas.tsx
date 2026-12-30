import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Layang, Tangan } from '../potongan';
import './workflow-dasar-kulkas.css';

/** Usulan AI ditempel di pintu kulkas dengan magnet. Kamu mencabut yang tidak perlu dan menempel yang hanya kamu tahu. */
export default function WorkflowDasarKulkas() {
  return (
    <CeritaLepas
      kelas="wk"
      tinggi={430}
      detik={9}
      label="Di pintu kulkas, lima usulan dari layang-layang menempel satu per satu: tamu, menu, belanja, kursi, dan balon. Sebuah tangan mencabut balon, lalu menempelkan kertas hijau berisi pantangan udang di sebelah menu."
      langkah={[
        { judul: 'AI mengusulkan', teks: 'Lima hal disiapkan.' },
        { judul: 'Coret', teks: 'Balon tidak usah.' },
        { judul: 'Tambah', teks: 'Tante pantang udang.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V386H0Z" />
      <path className="kayu" d="M0 386H680V430H0Z" />
      <path
        className="surat benda"
        d="M130 24Q130 12 142 12H498Q510 12 510 24V406Q510 418 498 418H142Q130 418 130 406ZM130 100H510"
      />
      <path className="bangku" d="M152 46V80M152 124V210" />
      <g transform="translate(510 60)">
        <path className="benang g-benang" d="M0 0Q50 40 90 20" />
      </g>
      <g transform="translate(600 84) scale(.800)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      {/* Jari di balik kertas, jadi digambar sebelum semua kertas */}
      <g transform="translate(452 196)">
        <g className="g-tangan">
          <g transform="scale(-.950 .950) rotate(-32)">
            <JariJepit />
          </g>
        </g>
      </g>
      {(
        [
          ['warga', 222, 176],
          ['mangkuk', 326, 176],
          ['keranjang', 222, 300],
          ['kursi', 326, 300],
          ['balon', 430, 300],
        ] as const
      ).map(([ikon, x, y], i) => (
        <g key={ikon} transform={`translate(${x} ${y})`}>
          <g className={`g-kertas-${i + 1}`}>
            <path className={i % 2 ? 'kertas muda' : 'kertas'} d="M-44-44H44V48H-44Z" />
            <circle className="tinta" cy="-36" r="6" />
            <g transform="translate(0 6) scale(1.300)">
              <Ikon nama={ikon} />
            </g>
          </g>
        </g>
      ))}
      <g transform="translate(430 176)">
        <g className="g-pantang">
          <path className="surat aksen" d="M-44-44H44V48H-44Z" />
          <circle className="tinta" cy="-36" r="6" />
          <g transform="translate(0 8) scale(1.300)">
            <Ikon nama="udang" kelas="ikon putih" />
          </g>
          <path className="coret" d="M-28 34 28-16" />
        </g>
      </g>
      <g transform="translate(452 196)">
        <g className="g-jari">
          <g transform="scale(-.950 .950) rotate(-32)">
            <Tangan pose="jepit" lengan={-16} />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
