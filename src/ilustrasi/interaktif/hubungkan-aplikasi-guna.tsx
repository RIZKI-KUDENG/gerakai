import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { JariJepit, Muncul, Tangan } from '../potongan';
import '../tokoh.css';

const X = [346, 474, 602];
const TANYA = ['kalender', 'kartu', 'berkas', 'obrolan'] as const;
const JAWAB = ['jam', 'orang', 'uang', 'centang'] as const;

/** Colokan berpindah ke benda yang dibutuhkan. Untuk urusan sekali saja, kertasnya diantar tangan. */
export default function PilihGuna({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  return (
    <svg className="panggung kanvas interaktif hg" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V400H0Z" />
      <path className="surat benda" d="M46 10H218Q236 10 236 28V372Q236 390 218 390H46Q28 390 28 372V28Q28 10 46 10Z" />
      <path className="latar" d="M40 28H224V372H40Z" />
      <path className="surat" d="M84 48H210V134H206L214 150 186 134H84Z" />
      <path className="kertas" d="M54 184H200V312H86L56 334Z" />
      {TANYA.map((ikon, i) => (
        <g key={ikon} transform="translate(147 91) scale(1.500)">
          <Muncul saat={ke === i}><Ikon nama={ikon} kelas="ikon sedang" /></Muncul>
        </g>
      ))}
      {JAWAB.map((ikon, i) => (
        <g key={ikon} transform="translate(127 230) scale(1.500)">
          <Muncul saat={ke === i}><Ikon nama={ikon} kelas="ikon sedang" /></Muncul>
        </g>
      ))}
      <path className="ikon" d="M80 280H174" />

      {/* Papan berisi kalender, kotak surat, dan map, masing-masing dengan lubang colokan */}
      <path className="surat" d="M296 48H396V164H296Z" />
      <path className="surat benda" d="M296 48H396V76H296Z" />
      <path className="goresan" d="M329 76V164M363 76V164M296 105H396M296 135H396" />
      <path className="ikon" d="M320 38V58M372 38V58" />
      <path className="surat benda" d="M424 164V92Q424 62 474 62T524 92V164Z" />
      <path className="ikon" d="M448 96H500" />
      <path className="surat" d="M452 74H496V96H452Z" />
      <path className="surat" d="M566 56H638V120H566Z" />
      <path className="ikon" d="M580 72H620" />
      <path className="surat kayu" d="M552 86H584L594 98H652V164H552Z" />
      <path className="surat kayu" d="M278 164H670V214H278Z" />
      <path className="tinta" d={X.map((x) => `M${x - 14} 180h8v18h-8ZM${x + 6} 180h8v18h-8Z`).join('')} />

      {X.map((x, i) => (
        <g key={x} className="g-kabel" style={{ opacity: ke === i ? 1 : 0 }}>
          <path className="ikon" d={`M236 340Q${x} 380 ${x} 266`} />
        </g>
      ))}
      <g className="g-kabel" style={{ opacity: ke === 3 ? 1 : 0 }}>
        <path className="ikon" d="M236 340Q300 372 380 366H574" />
      </g>
      <g className="g-colok" style={{ transform: ke === 3 ? 'translate(604px, 366px) rotate(90deg)' : `translate(${X[ke]}px, 236px)` }}>
        <path className="surat aksen" d="M-22-22H22V8L8 30H-8L-22 8Z" />
        <path className="bangku" d="M-10-40V-24M10-40V-24" />
      </g>

      <g transform="translate(292 262)">
        <g className="g-antar" style={{ transform: ke === 3 ? 'none' : 'translateX(460px)' }}>
          <g transform="translate(42 6) scale(-.900 .900) rotate(-8)"><JariJepit /></g>
          <path className="surat" d="M-44-38H44V46H-44Z" />
          <path className="ikon" d="M-28-18H28M-28 0H20M-28 18H8" />
          <g transform="translate(42 6) scale(-.900 .900) rotate(-8)"><Tangan pose="jepit" /></g>
        </g>
      </g>
    </svg>
  );
}
