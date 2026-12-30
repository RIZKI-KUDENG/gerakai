import { Cerita } from '../Cerita';
import { Bendera, Surat } from '../Panggung';
import './workflow-dasar.css';

const CENTANG = 'M-12 24l8 9 16-19';
const SILANG = 'M-10 14l20 20M10 14l-20 20';

/**
 * Cerita bab 3 (Workflow dasar): rencana dipecah, bendera muncul bertahap.
 * Bendera 1 dan 2 centang, bendera 3 silang, diperbaiki jadi centang, lalu bendera 4 selesai.
 */
export default function AdeganWorkflowDasar() {
  return (
    <Cerita
      kelas="wd"
      label="Seorang programmer mengirim rencana yang dipecah menjadi beberapa bagian lewat benang layang-layang. Bendera pertama dan kedua muncul dengan tanda centang, lalu bendera ketiga bertanda silang. Ia memeriksa dan mengirim perbaikan sehingga tanda silang berubah menjadi centang, lalu bendera keempat selesai."
      langkah={[
        { judul: 'Rencanakan', teks: 'Pecah jadi bagian.' },
        { judul: 'Kerjakan', teks: 'Satu demi satu.' },
        { judul: 'Periksa', teks: 'Nomor tiga salah.' },
        { judul: 'Perbaiki', teks: 'Beres sampai empat.' },
      ]}
      surat={
        <>
          <Surat ke={1} kelas="surat surat-rencana">
            <path className="goresan-rencana" d="M122-1h30M122 6h22M122 13h28" />
          </Surat>
          <Surat ke={2}>
            <path className="goresan" d="M64 6l6 6 12-13" />
          </Surat>
        </>
      }
      bendera={
        <>
          <Bendera ke={1} kelas="g-b1">
            <path className="tanda-hasil" d={CENTANG} />
          </Bendera>
          <Bendera ke={2} kelas="g-b2">
            <path className="tanda-hasil" d={CENTANG} />
          </Bendera>
          <Bendera ke={3} kelas="g-b3">
            <path className="tanda-hasil g-silang" d={SILANG} />
            <path className="tanda-hasil g-centang-3" d={CENTANG} />
          </Bendera>
          <Bendera ke={4} kelas="g-b4">
            <path className="tanda-hasil" d={CENTANG} />
          </Bendera>
        </>
      }
    />
  );
}
