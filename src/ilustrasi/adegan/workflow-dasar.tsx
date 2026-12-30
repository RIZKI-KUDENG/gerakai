import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { Kepala } from '../potongan';
import './workflow-dasar.css';

/** Lima tingkat rantang, `0 0` di tengah dasarnya, tinggi 65. */
function Rantang() {
  return (
    <>
      <path className="rangka" d="M-50 0V-65M50 0V-65" />
      <path
        className="kertas"
        d={[0, 1, 2, 3, 4].map((i) => `M-44 ${-13 * i - 11}H44L38 ${-13 * i - 1}H-38Z`).join('')}
      />
      <path className="goresan" d={[0, 1, 2, 3, 4].map((i) => `M-46 ${-13 * i - 13}H46`).join('')} />
    </>
  );
}

/** Rantang dua puluh tingkat roboh; dibagi empat, masing-masing dibuka dan dicek sebelum yang berikutnya. */
export default function WorkflowDasar() {
  return (
    <CeritaLepas
      kelas="wd"
      tinggi={440}
      detik={11}
      label="Rantang dua puluh tingkat bergoyang di meja, lalu roboh di depan pembaca. Sesudah itu datang empat rantang pendek bergiliran. Masing-masing dibuka dan diberi tanda cek sebelum rantang berikutnya datang."
      langkah={[
        { judul: 'Sekaligus', teks: 'Rantang 20 tingkat.' },
        { judul: 'Roboh', teks: 'Isinya berantakan.' },
        { judul: 'Bagi', teks: 'Lima tingkat dulu.' },
        { judul: 'Cek', teks: 'Beres, baru lanjut.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V348H0Z" />
      <path className="baju" d="M8 352V296Q12 250 58 244H112Q146 250 150 296V352Z" />
      <g transform="translate(82 256) scale(1.250)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>
      <path className="benda" d="M0 366H680V440H0Z" />
      <path className="surat kayu" d="M-9 348H689V368H-9Z" />

      <g transform="translate(450 346)">
        <g className="g-menara">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${-65 * i})`}>
              <g className={`g-roboh-${i}`}>
                <Rantang />
                {i === 3 && <path className="rangka" d="M-50-65Q-50-92 0-92T50-65" />}
              </g>
            </g>
          ))}
        </g>
      </g>

      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${212 + i * 122} 346)`}>
          <g className={`g-datang g-giliran-${i}`}>
            <Rantang />
            <g transform="translate(-50 -66)">
              <g className={`g-tutup g-giliran-${i}`}>
                <path className="surat benda" d="M0-12H100V0H0ZM40-12V-22H60V-12" />
              </g>
            </g>
            <g transform="translate(0 -33)">
              <g className={`g-cek g-giliran-${i}`}>
                <path className="surat aksen" d="M-23-23H23V23H-23Z" />
                <Ikon nama="centang" kelas="ikon putih" />
              </g>
            </g>
          </g>
        </g>
      ))}
    </CeritaLepas>
  );
}
