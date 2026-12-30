import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Layang } from '../potongan';
import './kalau-ai-salah-ralat.css';

const RUMAH = [130, 340, 550];
const DINDING = ['M-80 0V-140H80V0Z', 'M-80 0V-150H80V0Z', 'M-80 0V-130H80V0Z'];
const ATAP = ['M-96-140 0-204 96-140Z', 'M-94-150-70-200H70L94-150Z', 'M-94-130-30-196 94-130Z'];

/** Deretan tiga rumah di gang: surat ralat membetulkan jam yang telanjur menyebar. */
export default function SelaRalat() {
  return (
    <CeritaLepas
      kelas="kr"
      tinggi={400}
      detik={9}
      label="Tiga selebaran dengan jam yang salah terbang ke tiga rumah di gang. Sebuah surat ralat berjalan dari rumah ke rumah. Di tiap rumah jarum jamnya berputar dari 7 ke 9, sampai semuanya menunjukkan jam yang benar."
      langkah={[
        { judul: 'Telanjur', teks: 'Jam 7 menyebar.' },
        { judul: 'Kirim ralat', teks: 'Bukan 7, tapi jam 9.' },
        { judul: 'Semua tahu', teks: 'Jamnya sudah sama.' },
      ]}
    >
      <path className="tanah" d="M0 340H680V392H0Z" />
      <g transform="translate(60 60)">
        <path className="benang g-benang" d="M0 0Q-30 60-70 40" />
      </g>
      <g transform="translate(64 60) scale(.750)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      {RUMAH.map((x, i) => (
        <g key={x} transform={`translate(${x} 340)`}>
          <path className={i % 2 ? 'surat benda' : 'surat dinding'} d={DINDING[i]} />
          <path className="surat kayu" d={ATAP[i]} />
          <path className="surat" d="M22 0V-84H64V0Z" />
          <g transform="translate(43 -42)">
            <g className={`g-lampu-${i + 1}`}>
              <path className="surat aksen" d="M-21-42H21V42H-21Z" />
              <g transform="scale(.800)">
                <Ikon nama="centang" kelas="ikon putih" />
              </g>
            </g>
          </g>
          <g transform="translate(-30 -70)">
            <g className={`g-sebar-${i + 1}`}>
              <circle className="kertas" r="36" />
              <path className="ikon" d="M0 0V-24" />
              <g className={`g-jarum-${i + 1}`}>
                <path className="ikon" d="M0 0V-15" />
              </g>
            </g>
          </g>
        </g>
      ))}
      <g transform="translate(626 366)">
        <g className="g-ralat">
          <path className="surat aksen" d="M-30-20H30V20H-30ZM30-20 0 4-30-20" />
        </g>
      </g>
    </CeritaLepas>
  );
}
