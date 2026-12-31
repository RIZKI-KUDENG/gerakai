import type { GambarInteraktif } from '../../bab/tipe';
import { lebarTulisan, tulisan } from '../huruf';
import { Kepala, Muncul } from '../potongan';
import '../tokoh.css';
import './banyak-agent-gapura.css';

const tengah = (teks: string) => tulisan(teks, -lebarTulisan(teks) / 2);

/** Corak tebakan tiap agent, lalu corak yang tertulis di pesan. `0 0` di puncak tiang, lebar 72. */
const TEBAKAN = [
  'M-16 30v.1M16 54v.1M-16 78v.1M16 102v.1M-16 126v.1M16 150v.1M-16 174v.1M16 198v.1M-16 222v.1M16 246v.1',
  'M-34 34 0 58 34 34M-34 84 0 108 34 84M-34 134 0 158 34 134M-34 184 0 208 34 184',
];
const PESAN = 'M-35 60 35 20M-35 110 35 70M-35 160 35 120M-35 210 35 170M-35 260 35 220';

function Papan() {
  return (
    <>
      <path className="kertas" d="M-262-29H262V29H-262Z" />
      <path className="ikon" transform="translate(0 18)" d={tengah('KAMPUNG KITA')} />
    </>
  );
}

/** Dua agent membuat satu gapura tanpa saling melihat. Tiap keterangan di pesan menghapus satu ketidakcocokan. */
export default function RacikGapura({ aktif, label }: GambarInteraktif) {
  const [ukuran, corak, batas] = aktif;
  const lengkap = aktif.every(Boolean);
  return (
    <svg className={`panggung kanvas interaktif bg${lengkap ? ' cocok' : ''}`} viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V390H0Z" />

      {/* Umbul-umbul, saat semuanya cocok */}
      <g transform="translate(340 150)">
        <Muncul saat={lengkap}>
          <path className="garis" d="M-206 0Q0 40 206 0" />
          <path className="surat aksen" d="M-160 8-120 13-142 44ZM-20 20H20L0 52ZM120 13 160 8 142 44Z" />
          <path className="surat" d="M-90 16-50 19-71 50ZM50 19 90 16 71 50Z" />
        </Muncul>
      </g>

      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i ? 550 : 130} 142)`}>
          <g className="g-tiang" style={{ transform: i && !ukuran ? 'translateY(100px)' : 'none' }}>
            <path className="kertas" d="M-36 0H36V270H-36Z" />
            <path className={i ? 'ikon g-tebak' : 'ikon titik g-tebak'} style={{ opacity: corak ? 0 : 1, strokeWidth: i ? 5 : 14 }} d={TEBAKAN[i]} />
            <path className="batas lurus g-corak" style={{ opacity: corak ? 1 : 0, strokeWidth: 17 }} d={PESAN} />
          </g>
        </g>
      ))}

      {/* Papan nama: dua agent sama-sama membuatnya, sampai batas tugasnya ditulis */}
      <g className="g-papan" style={{ transform: ukuran ? 'translate(340px, 113px)' : 'translate(340px, 158px) rotate(13.4deg)' }}>
        <g transform="translate(8 -53) rotate(-4)"><Muncul saat={!batas}><Papan /></Muncul></g>
        <Papan />
      </g>

      {/* Pembaca, yang menyatukan hasilnya */}
      <path className="baju" d="M262 400V376Q268 342 306 338H362Q400 342 406 376V400Z" />
      <g transform="translate(330 350)">
        <Kepala />
      </g>

      <path className="tanah" d="M0 390H680V440H0Z" />
      {['agent 1', 'agent 2'].map((nama, i) => (
        <path key={nama} className="ikon sedang" transform={`translate(${i ? 550 : 130} 424) scale(.680)`} d={tengah(nama)} />
      ))}
    </svg>
  );
}
