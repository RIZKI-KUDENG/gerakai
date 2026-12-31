import type { GambarInteraktif } from '../../bab/tipe';
import { Air, Daun, Kaktus, PANTANG, Penyiram, TETES } from '../adegan/instruksi-skill-memori';
import { Ikon, type NamaIkon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Papan yang ikut menumpuk, dari yang paling belakang. Yang penting tinggal terlihat sudutnya. */
const TUMPUK: [NamaIkon, number, number, number][] = [
  ['musik', 72, 146, -8],
  ['jam', 180, 132, 7],
  ['sapu', 58, 224, 5],
  ['bulan', 192, 216, -6],
  ['kalender', 122, 186, -4],
  ['payung', 156, 274, 6],
  ['obrolan', 82, 292, -7],
];

/** Mutu instruksi: satu papan jelas, papan bertumpuk, atau dua papan yang bertentangan. */
export default function PilihPapan({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  return (
    <svg className="panggung kanvas interaktif ip" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V420H0Z" />
      <path className="surat kayu" d="M-9 356H689V376H-9Z" />

      <g transform="translate(310 284) scale(1.200)"><Kaktus miring={ke === 1 ? 14 : 0} /></g>
      <g transform="translate(478 284) scale(1.200)"><Daun /></g>

      {/* Papan pantangan yang sama di ketiga keadaan */}
      <path className="surat kayu" d="M122 240H134V348H156V356H100V348H122Z" />
      <path className="surat aksen" d="M76 150H180V246H76Z" />
      <path className="ikon putih" transform="translate(128 200) scale(1.600)" d={PANTANG} />

      {/* Bertentangan: papan kedua menyuruh sebaliknya */}
      <g transform="translate(128 94)">
        <Muncul saat={ke === 2}>
          <path className="surat aksen" d="M-52-48H52V48H-52Z" />
          <path className="ikon putih" transform="translate(0 4) scale(1.600)" d={TETES} />
        </Muncul>
      </g>

      {/* Bertumpuk: papan lain menutupinya */}
      {TUMPUK.map(([nama, x, y, putar]) => (
        <g key={nama} transform={`translate(${x} ${y}) rotate(${putar})`}>
          <Muncul saat={ke === 1}>
            <path className="surat aksen" d="M-46-36H46V36H-46Z" />
            <g transform="scale(1.350)"><Ikon nama={nama} kelas="ikon putih" /></g>
          </Muncul>
        </g>
      ))}

      {/* Penyiram AI: melewati kaktus, menyiramnya, atau berhenti bingung */}
      <g className="g-siram" style={{ transform: `translate(${[580, 420, 478][ke]}px, ${ke === 2 ? 66 : 74}px) rotate(${ke === 2 ? 12 : -14}deg)` }}>
        <g transform="scale(.920)"><Penyiram /></g>
      </g>
      <g className="g-air" style={{ transform: `translateX(${ke === 0 ? 468 : 308}px)`, opacity: ke === 2 ? 0 : 1 }}>
        <g transform="translate(0 100)"><Air /></g>
      </g>
      <g transform="translate(310 100) scale(1.700)">
        <Muncul saat={ke === 2}><Ikon nama="tanya" /></Muncul>
      </g>
    </svg>
  );
}
