import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon, type NamaIkon } from '../ikon';
import { Kepala, Layang, Muncul } from '../potongan';
import '../tokoh.css';
import './cara-menyuruh-ai-samar.css';

const BENDA: NamaIkon[] = ['kartu', 'obrolan', 'tiga'];

/** Close-up wajah: yang jelas di kepala baru sampai ke AI setelah ditulis. */
export default function SamarPikiran({ aktif, label }: GambarInteraktif) {
  const lengkap = aktif.every(Boolean);
  return (
    <svg
      className={`panggung kanvas interaktif is${lengkap ? ' lengkap' : ''}`}
      viewBox="0 0 680 340"
      role="img"
      aria-label={label}
    >
      <path className="baju" d="M-10 340Q10 290 100 290T238 340Z" />
      <g transform="translate(112 312) scale(1.720)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>

      {/* Yang ada di pikiranmu */}
      <path
        className="surat pikiran"
        d="M264 20H428Q452 20 452 44V84Q452 108 428 108H264Q240 108 240 84V44Q240 20 264 20ZM250 126a8 8 0 1 0 16 0a8 8 0 1 0-16 0M240 148a5 5 0 1 0 10 0a5 5 0 1 0-10 0"
      />
      {BENDA.map((benda, i) => (
        <g key={benda} transform={`translate(${284 + i * 62} 64) scale(1.150)`}>
          <Ikon nama={benda} />
        </g>
      ))}

      {/* Yang sampai ke AI */}
      <path className="benang" d="M572 84Q400 190 236 330M572 150Q560 196 474 200H338M572 150Q580 200 660 200" />
      <g transform="translate(572 84) scale(1.050)">
        <g className="g-putar" style={{ transform: `rotate(${lengkap ? 4 : 22}deg)`, transformOrigin: '0 64px' }}>
          <Layang />
        </g>
      </g>
      {BENDA.map((benda, i) => {
        const x = 392 + i * 104;
        return (
          <g key={benda} transform={`translate(${x} 200)`}>
            <path
              className={i % 2 ? 'kertas muda' : 'kertas'}
              d="M-44 0H44L41 104 0 92-41 104Z"
            />
            <g transform="translate(0 46) scale(1.700)">
              <Muncul saat={!aktif[i]}>
                <Ikon nama="tanya" />
              </Muncul>
            </g>
            <g transform="translate(0 46)">
              <g
                className="g-kirim"
                style={
                  aktif[i]
                    ? { transform: 'scale(1.700)' }
                    : { transform: `translate(${284 + i * 62 - x}px, -182px)`, opacity: 0 }
                }
              >
                <Ikon nama={benda} />
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
