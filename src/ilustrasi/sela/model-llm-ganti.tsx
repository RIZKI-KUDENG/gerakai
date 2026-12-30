import { CeritaLepas } from '../KerangkaCerita';
import { Label, LayangLabel } from '../adegan/model-llm';
import { JariJepit, Tangan } from '../potongan';
import './model-llm-ganti.css';

/** Ponselnya tetap, layang-layang di ujung benangnya yang bertukar. */
export default function SelaModelLlmGanti() {
  return (
    <CeritaLepas
      kelas="mg"
      tinggi={420}
      detik={9}
      label="Di aplikasi obrolan yang sama, bilah jatah habis dan layang-layang L di ujung benang berganti menjadi S. Jawaban berikutnya lebih pendek. Pembaca menemukan label S di atas obrolan, lalu memilih L lagi setelah jatahnya kembali."
      langkah={[
        { judul: 'Tanya', teks: 'Dijawab lengkap.' },
        { judul: 'Jatah habis', teks: 'AI-nya berganti.' },
        { judul: 'Periksa', teks: 'Kok labelnya S?' },
        { judul: 'Pilih lagi', teks: 'Jatahnya kembali.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V420H0Z" />
      <g transform="translate(300 64)">
        <g className="g-benang">
          <path className="benang" d="M0 0Q120-40 236 92" />
          <g transform="translate(236 92)">
            <g className="g-besar">
              <LayangLabel ukuran="L" s={1.5} />
            </g>
            <g className="g-kecil">
              <LayangLabel ukuran="S" s={0.7} />
            </g>
          </g>
        </g>
      </g>

      <g transform="translate(94 330)">
        <g className="g-tangan">
          <JariJepit />
        </g>
      </g>
      <path className="surat benda" d="M118 14H302Q322 14 322 34V440H98V34Q98 14 118 14Z" />
      <path className="latar" d="M108 112H312V440H108Z" />
      <path className="kayu" d="M184 58H298V74H184Z" />
      <path className="tinta g-jatah" d="M184 58H298V74H184Z" />
      <g transform="translate(150 47)">
        <g className="g-cek">
          <g className="g-label-1">
            <Label ukuran="L" />
          </g>
          <g className="g-label-2">
            <Label ukuran="S" />
          </g>
        </g>
      </g>

      {[126, 262].map((y, i) => (
        <g key={y} className={`g-tanya-${i + 1}`}>
          <path className="surat" d={`M196 ${y}H300V${y + 32}H196Z`} />
          <path className="ikon" d={`M210 ${y + 16}H286`} />
        </g>
      ))}
      {[172, 308].map((y, i) => (
        <g key={y} className={`g-jawab-${i + 1}`}>
          <path className="kertas" d={`M130 ${y}H280V${y + 76}H130Z`} />
          <path className="ikon" d={`M146 ${y + 18}H264M146 ${y + 38}H264M146 ${y + 58}H220`} />
        </g>
      ))}
      <g className="g-singkat">
        <path className="kertas" d="M130 308H206V342H130Z" />
        <path className="ikon" d="M146 325H190" />
      </g>
      <g transform="translate(94 330)">
        <g className="g-tangan">
          <Tangan pose="jepit" />
        </g>
      </g>
    </CeritaLepas>
  );
}
