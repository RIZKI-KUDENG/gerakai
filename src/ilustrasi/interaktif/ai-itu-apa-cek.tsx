import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon, type NamaIkon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';
import './ai-itu-apa-cek.css';

const BUKTI: readonly [NamaIkon, number][] = [
  ['jam', 150],
  ['kalender', 286],
  ['keranjang', 600],
];
const KERTAS: readonly NamaIkon[] = ['jam', 'kalender', 'rumah'];

/** Muka warung soto dari seberang jalan: kaca pembesar memeriksa fakta satu per satu. */
export default function SamarCek({ aktif, label }: GambarInteraktif) {
  const semua = aktif.every(Boolean);
  return (
    <svg className="panggung kanvas interaktif ck" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="benang" d="M44 58H640" />
      <g transform="translate(50 60) scale(.620)">
        <g className="g-layang" style={{ transform: semua ? 'rotate(0deg)' : 'rotate(-18deg)' }}>
          <Layang />
        </g>
      </g>
      <path className="surat dinding" d="M74 190H486V396H74Z" />
      <path className="surat benda" d="M54 190 84 138H476L506 190Q478 212 450 190 422 212 393 190 365 212 337 190 308 212 280 190 252 212 223 190 195 212 167 190 138 212 110 190 82 212 54 190Z" />
      <path className="surat kayu" d="M104 226H196V396H104ZM226 330H466V396H226Z" />
      <path className="surat benda" d="M346 226H466V300H346Z" />
      <path className="surat kayu" d="M524 320 536 286H664L676 320ZM534 320V396M666 320V396M524 352H676" />
      <path className="tanah" d="M0 396H680V406H0Z" />
      {BUKTI.map(([ikon, x], i) => (
        <g key={ikon} transform={`translate(${x} 272)`}>
          <g transform="scale(.900)">
            <Ikon nama={ikon} />
          </g>
          <Muncul saat={aktif[i]}>
            <path className="pegangan" d="M38 38 66 66" />
            <path className="surat kaca" d="M-54 0a54 54 0 1 0 108 0a54 54 0 1 0-108 0" />
            <g transform="scale(1.900)">
              <Ikon nama={ikon} kelas="ikon sedang" />
            </g>
          </Muncul>
        </g>
      ))}
      {KERTAS.map((ikon, i) => (
        <g key={ikon} transform={`translate(${190 + i * 180} 62)`}>
          <path className={i % 2 ? 'kertas muda' : 'kertas'} d="M-72-34H72V34H-72Z" />
          <g transform="translate(-34 0) scale(1.200)">
            <Ikon nama={ikon} />
          </g>
          <g transform="translate(34 0) scale(1.200)">
            <Muncul saat={aktif[i]}>
              <Ikon nama={i === 1 ? 'centang' : 'silang'} />
            </Muncul>
            <Muncul saat={!aktif[i]}>
              <path className="ikon" d="M-18-7H18M-18 7H6" />
            </Muncul>
          </g>
        </g>
      ))}
    </svg>
  );
}
