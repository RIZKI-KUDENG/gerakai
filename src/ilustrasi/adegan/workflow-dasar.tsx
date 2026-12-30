import { Ikon } from '../ikon';
import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Kepala, Layang, Tangan } from '../potongan';
import './workflow-dasar.css';

/** Layang-layang mengangkut dua puluh piring dalam satu menara. Menaranya oleng dan runtuh sebelum sampai meja. */
export default function WorkflowDasar() {
  return (
    <CeritaLepas
      kelas="wd"
      tinggi={440}
      detik={11}
      label="Seseorang menunggu di balik meja ruang tamu. Layang-layang mengangkut dua puluh piring dalam satu menara, lalu menaranya oleng dan runtuh. Orang itu mengangkat rencana berisi empat bagian, piring diangkut empat kali, dan tiap tumpukan diperiksa sebelum berikutnya."
      langkah={[
        { judul: 'Sekaligus', teks: 'Dua puluh piring.' },
        { judul: 'Runtuh', teks: 'Belum sampai meja.' },
        { judul: 'Bagi dulu', teks: 'Empat angkutan.' },
        { judul: 'Cek tiap kali', teks: 'Baru angkut lagi.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V424H0Z" />
      <path className="benda" d="M250 60H440V210H250Z" />
      <path className="latar" d="M262 72H340V198H262ZM350 72H428V198H350Z" />
      <path className="tanah" d="M0 424H680V440H0Z" />
      <path className="baju" d="M12 340V264Q18 224 60 212H106Q150 222 156 264V340Z" />
      <g transform="translate(84 214) scale(1.100)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>
      <g className="g-rencana">
        <g transform="translate(104 274) rotate(-34) scale(.620)">
          <JariJepit />
        </g>
        <path className="surat aksen" d="M100 212H196V324H100Z" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(130 ${230 + i * 25})`}>
            <path className="surat" d="M-10-9H10V9H-10Z" />
            <path className="ikon putih" d="M22 0H52" />
            <g transform="scale(.600)">
              <g className={`g-cek-${i + 1}`}>
                <Ikon nama="centang" />
              </g>
            </g>
          </g>
        ))}
        <g transform="translate(104 274) rotate(-34) scale(.620)">
          <Tangan pose="jepit" lengan={-20} />
        </g>
      </g>
      <path className="kayu" d="M0 330H462V346H0Z" />
      <path className="benda" d="M0 346H450V440H0Z" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${238 + i * 60} 330)`}>
          <g className={`g-angkut-${i + 1}`}>
            <path
              className={i % 2 ? 'kertas muda' : 'kertas'}
              d={[0, 1, 2, 3, 4]
                .map((k) => `M-27 ${-11 * k - 8}H27L17 ${-11 * k - 2}H-17Z`)
                .join('')}
            />
          </g>
        </g>
      ))}
      <g transform="translate(560 392)">
        <g className="g-menara">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${-55 * i})`}>
              <g className={`g-runtuh-${i + 1}`}>
                <path
                  className={i % 2 ? 'kertas muda' : 'kertas'}
                  d={[0, 1, 2, 3, 4]
                    .map((k) => `M-27 ${-11 * k - 8}H27L17 ${-11 * k - 2}H-17Z`)
                    .join('')}
                />
              </g>
            </g>
          ))}
        </g>
      </g>
      <g transform="translate(560 110)">
        <g className="g-layang">
          <path className="benang g-benang" d="M0 0Q90 30 700-60" />
          <path className="benang" d="M-32-6-44 278M32-6 44 278" />
          <path className="bangku" d="M-48 282H48" />
          <g transform="scale(.800)">
            <Layang />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
