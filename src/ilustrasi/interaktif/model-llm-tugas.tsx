import type { GambarInteraktif } from '../../bab/tipe';
import { Label } from '../adegan/model-llm';
import { Ikon } from '../ikon';
import { Kepala, Muncul } from '../potongan';
import '../tokoh.css';

/** Tiap tugas: letak bangku S, lalu tangga L. Rak ada di kiri, pembaca di kanan. */
const LETAK = [
  [478, 386],
  [478, 236],
  [92, 410],
  [84, 226],
];
const TUGAS = ['ayam', 'obrolan', 'rumah'] as const;

/** Kartu tugas; `0 0` di tengah tepi bawahnya. Kontrakan ada tiga. */
function Kartu({ ke }: { ke: number }) {
  return (
    <>
      <path className="surat" d={ke === 2 ? 'M-78-44H78V0H-78ZM-26-44V0M26-44V0' : 'M-28-44H28V0H-28Z'} />
      {(ke === 2 ? [-52, 0, 52] : [0]).map((x) => (
        <g key={x} transform={`translate(${x} -22) scale(.850)`}>
          <Ikon nama={TUGAS[ke]} />
        </g>
      ))}
    </>
  );
}

/** Bangku S sampai ke papan rendah, tangga L sampai ke papan atas. Obat terkunci di lemari apotek. */
export default function PilihTugas({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const [kecil, besar] = LETAK[ke];
  return (
    <svg className="panggung kanvas interaktif ml" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V372H0Z" />
      <path className="kayu" d="M0 372H680V400H0Z" />

      {/* Rak warung: tepi putus-putus menandai tempat asal tugasnya */}
      <path className="surat benda" d="M226 82H258V120H226ZM264 66H296V120H264ZM112 172H150V210H112ZM156 172H194V210H156ZM246 160H290V210H246ZM176 262H212V300H176ZM220 262H256V300H220Z" />
      <path className="surat kayu" d="M22 40H38V372H22ZM304 40H320V372H304Z" />
      <path className="surat kayu" d="M12 120H330V134H12ZM12 210H330V224H12ZM12 300H330V314H12Z" />
      <g transform="translate(92 300)">
        <Muncul saat={ke < 2}>
          <path className="goresan putus" d="M-28 0V-44H28V0" />
        </Muncul>
      </g>
      <g transform="translate(128 120)">
        <Muncul saat={ke === 2}>
          <path className="goresan putus" d="M-78 0V-44H78V0" />
          <path className="ikon putus" d="M-36 166V24" />
        </Muncul>
      </g>

      {/* Pembaca menunggu di meja */}
      <path className="baju" d="M556 312V250Q560 222 594 218H690V312Z" />
      <g transform="translate(618 228) scale(-1.150 1.150)">
        <Kepala />
      </g>
      <path className="surat kayu" d="M560 318H576V372H560ZM532 300H690V318H532Z" />

      {/* Tangga L */}
      <g transform="translate(0 120)">
        <g className="g-tangga" style={{ transform: `translateX(${besar}px)` }}>
          <path className="kertas muda" d="M-36 66H36V76H-36ZM-44 132H44V142H-44ZM-50 198H50V208H-50Z" />
          <path className="kertas" d="M-36 0H36V12H28L58 252H44L16 12H-16L-44 252H-58L-28 12H-36Z" />
          <g transform="translate(0 84)"><Label ukuran="L" /></g>
          {[0, 2].map((i) => (
            <Muncul key={i} saat={ke === i}><Kartu ke={i} /></Muncul>
          ))}
        </g>
      </g>

      {/* Obat: milik apotek dan terkunci, jadi tangga setinggi apa pun tidak menolong */}
      <g transform="translate(414 372)">
        <Muncul saat={ke === 3}>
          <path className="surat" d="M-84-262H84V0H-84ZM-28-330H28V-274H-28Z" />
          <path className="surat benda" d="M-70-246H70V-112H-70ZM-70-98H70V-14H-70Z" />
          <path className="surat" d="M-54-186V-222H-30V-186ZM-12-186V-222H12V-186ZM30-186V-222H54V-186ZM-54-122V-160H-30V-122ZM30-122V-160H54V-122Z" />
          <path className="ikon" d="M-70-184H70M0-318V-286M-16-302H16" />
          <g transform="translate(0 -104) scale(2)">
            <path className="latar" d="M-14-2H14V17H-14Z" />
            <Ikon nama="gembok" kelas="ikon sedang" />
          </g>
        </Muncul>
      </g>

      {/* Bangku S */}
      <g transform="translate(0 300)">
        <g className="g-bangku" style={{ transform: `translateX(${kecil}px)` }}>
          <path className="kertas" d="M-42 0H42V12H34L42 72H28L22 12H-22L-28 72H-42L-34 12H-42Z" />
          <g transform="translate(0 20)"><Label ukuran="S" /></g>
          {[0, 1].map((i) => (
            <Muncul key={i} saat={ke === i}><Kartu ke={i} /></Muncul>
          ))}
        </g>
      </g>
    </svg>
  );
}
