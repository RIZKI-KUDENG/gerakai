import type { GambarInteraktif } from '../../bab/tipe';
import { lebarTulisan, tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

const X = [122, 340, 558];

/** Bola lampu bergantung, `0 0` di tengah kacanya. */
function Lampu({ nyala }: { nyala: boolean }) {
  return (
    <>
      <path className="surat benda" d="M-26 0a26 26 0 1 0 52 0a26 26 0 1 0-52 0" />
      <Muncul saat={nyala}>
        <path className="kertas" d="M-26 0a26 26 0 1 0 52 0a26 26 0 1 0-52 0" />
        <path className="rute" style={{ strokeWidth: 6 }} d="M-44 0H-60M44 0H60M-32 30-44 41M32 30 44 41M-34-26-46-36M34-26 46-36" />
      </Muncul>
      <path className="surat kayu" d="M-12-44H12V-22H-12Z" />
    </>
  );
}

/** Tiga agent yang sama, tiga macam pekerjaan: terpisah, berantai, dan terlalu kecil. */
export default function PilihLampu({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const rantai = ke === 1;
  const satu = ke === 2;
  return (
    <svg className="panggung kanvas interaktif bl" viewBox="0 0 680 430" role="img" aria-label={label}>
      <path className="siluet" d="M0 0H680V430H0Z" />
      <path className="kayu" d="M0 0H680V22H0Z" />
      <path className="benda" d="M0 366H680V430H0Z" />

      {/* Kabel: sendiri-sendiri, atau menyambung dari lampu sebelumnya */}
      {X.map((x, i) => (
        <path key={x} className="ikon putih g-kabel" style={{ opacity: (rantai && i) || (satu && i !== 1) ? 0 : 1 }} d={`M${x} 22V70`} />
      ))}
      <path className="ikon putih g-kabel" style={{ opacity: rantai ? 1 : 0 }} d="M122 74Q231 10 340 74 449 10 558 74" />

      {X.map((x, i) => (
        <g key={x} transform={`translate(${x} 112)`}>
          <Muncul saat={!satu || i === 1}><Lampu nyala={satu || !rantai || i === 0} /></Muncul>
        </g>
      ))}

      {/* Tiap tangga satu agent, tiap agent satu tagihan */}
      {X.map((x, i) => (
        <g key={x} className="g-tangga" style={{ transform: satu ? `translateX(${340 + (i - 1) * 92}px) rotate(0deg)` : `translateX(${x}px)` }}>
          <path className="rute" style={{ strokeWidth: 11 }} d="M-20 184-50 372M20 184 50 372M-33 268H33M-40 314H40" />
          <path className="kertas" d="M-34 164H34V214H-34Z" />
          <path className="ikon" transform="translate(0 204) scale(.840)" d={tulisan(String(i + 1), -lebarTulisan(String(i + 1)) / 2)} />
          <path className="surat" d="M-34 352H34V416L23 408 12 416 0 408-12 416-23 408-34 416Z" />
          <g transform="translate(0 380) scale(1.150)"><Ikon nama="uang" kelas="ikon sedang" /></g>
        </g>
      ))}

      {/* Menunggu giliran */}
      {X.slice(1).map((x) => (
        <g key={x} transform={`translate(${x + 74} 190) scale(1.500)`}>
          <Muncul saat={rantai}><Ikon nama="jam" kelas="ikon putih sedang" /></Muncul>
        </g>
      ))}
    </svg>
  );
}
