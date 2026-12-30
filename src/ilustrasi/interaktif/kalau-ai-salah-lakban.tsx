import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

const ISIAN_Y = [126, 216, 306];
const GARIS_ISIAN = [
  'M-88-8H60M-88 10H20',
  'M-88 0H-76M-62 0H-50M-28 0H-16M-2 0H10M24 0H36M50 0H62',
  'M-88-8H110M-88 10H40',
];
const SURAT_Y = [208, 270, 332];

/** Formulir izin sekolah di meja: lakban ungu menutup data pribadi sebelum dikirim ke AI. */
export default function SamarLakban({ aktif, label }: GambarInteraktif) {
  const n = aktif.filter(Boolean).length;
  return (
    <svg className="panggung kanvas interaktif kl" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="kayu" d="M0 0H680V400H0Z" />
      <path className="surat" d="M24 16H390V384H24Z" />
      <path className="ikon" d="M52 52H230M52 74H160" />
      <path className="surat" d="M316 36H368V92H316Z" />
      <path className="tanah" d="M326 92Q326 72 342 72T358 92ZM333 58a9 9 0 1 0 18 0a9 9 0 1 0-18 0" />
      {ISIAN_Y.map((y, i) => (
        <g key={y} transform={`translate(207 ${y})`}>
          <path className="surat" d="M-155-32H155V32H-155Z" />
          <g transform="translate(-122 0)">
            {i === 0 ? (
              <Ikon nama="orang" />
            ) : i === 1 ? (
              <path className="ikon" d="M-12-16-16 16M6-16 2 16M-20-6H14M-22 7H12" />
            ) : (
              <path className="ikon" d="M-5 4V-14a5 5 0 0 1 10 0V4a9 9 0 1 1-10 0ZM0-6V10" />
            )}
          </g>
          <path className="ikon" d={GARIS_ISIAN[i]} />
          <g transform="translate(155 0)">
            <g className="g-tali" style={{ transform: aktif[i] ? 'scaleX(0)' : 'none' }}>
              <path className="benang" d={`M0 0Q110 ${-20 - i * 20} 228 ${-46 - i * 90}`} />
            </g>
          </g>
          <g transform="translate(-160 0) rotate(-2)">
            <g className="g-lakban" style={{ transform: aktif[i] ? 'none' : 'scaleX(0)' }}>
              <path className="surat aksen" d="M0-28H322V28H0Z" />
              <path className="ikon putih" d="M120-14H108V14H120M204-14H216V14H204M140 0H184" />
            </g>
          </g>
        </g>
      ))}
      <path className="benang" d="M590 80V176" />
      <g transform="translate(590 84) scale(.950)">
        <g className="g-layang" style={{ transform: `rotate(${(3 - n) * -7}deg)` }}>
          <Layang />
        </g>
      </g>
      <path className="kertas" d="M506 172H666V384H506Z" />
      {SURAT_Y.map((y, i) => (
        <g key={y} transform={`translate(586 ${y})`}>
          <path className="ikon" d="M-62 24H62" />
          <Muncul saat={!aktif[i]}>
            <path className="ikon" d="M-62-2H46" />
          </Muncul>
          <Muncul saat={aktif[i]}>
            <path className="ikon" d="M-46-14H-56V10H-46M10-14H20V10H10" />
          </Muncul>
        </g>
      ))}
    </svg>
  );
}
