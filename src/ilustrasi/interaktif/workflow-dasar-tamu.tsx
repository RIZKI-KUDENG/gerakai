import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Dua puluh piring di atas tikar harus terisi dari dana yang terbatas. */
export default function WorkflowDasarTamu({ aktif, label }: GambarInteraktif) {
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 390" role="img" aria-label={label}>
      <path className="surat kayu" d="M20 20H440V346H20Z" />
      <path className="dinding" d="M42 22H418V344H42Z" />
      <path className="benda" d="M520 96H640V262H520Z" />
      {[0, 1].map((b) => {
        const isi = Array.from({ length: 20 }, (_, k) => k).filter(
          (k) => (k % 5 > 2 && k > 4) === (b === 1),
        );
        const bulat = (r: number) =>
          isi
            .map(
              (k) =>
                `M${88 + (k % 5) * 72 - r} ${68 + ((k / 5) | 0) * 76}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`,
            )
            .join('');
        return (
          <g key={b}>
            <path className="surat" d={bulat(28)} />
            <g className="g-isi" style={{ opacity: b && aktif[0] ? 0 : 1 }}>
              <path className="kertas" d={bulat(15)} />
            </g>
          </g>
        );
      })}
      <g transform="translate(580 262)">
        <g
          className="g-dana"
          style={{ transform: `scaleY(${aktif[1] ? 0.78 : aktif[2] ? 1.3 : 0.94})` }}
        >
          <path className="kertas muda" d="M-56-140H56V0H-56Z" />
        </g>
      </g>
      <path className="surat kosong" d="M520 96V262H640V96" />
      <path className="coret" d="M506 122H654" />
      <g transform="translate(486 122)">
        <Ikon nama="uang" kelas="ikon sedang" />
      </g>
      {(['sayur', 'telur', 'ayam'] as const).map((ikon, i) => (
        <g key={ikon} transform={`translate(${514 + i * 66} 316)`}>
          <path className="surat putus" d="M-28-28H28V28H-28Z" />
          <Muncul saat={i < 2 || !aktif[1]}>
            <path className="kertas" d="M-28-28H28V28H-28Z" />
            <Ikon nama={ikon} />
          </Muncul>
        </g>
      ))}
      <path className="benang" d="M580 40Q630 10 690 26" />
      <g transform="translate(580 40) scale(.560)">
        <g className="g-layang" style={{ transform: aktif[0] ? 'rotate(32deg)' : 'none' }}>
          <Layang />
        </g>
      </g>
    </svg>
  );
}
