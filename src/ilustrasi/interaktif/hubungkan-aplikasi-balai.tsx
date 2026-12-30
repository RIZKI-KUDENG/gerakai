import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Draf berisi jam yang keliru. Kamu bisa membetulkannya dulu atau langsung menyetujui. */
export default function HubungkanAplikasiBalai({ aktif, label }: GambarInteraktif) {
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="tanah" d="M0 372H680V382H0Z" />
      <path className="surat dinding" d="M352 170H640V372H352Z" />
      <path className="surat kayu" d="M318 170 396 96H596L674 170Z" />
      <path className="benda" d="M372 214H426V276H372ZM566 214H620V276H566Z" />
      <path className="surat" d="M450 236H542V372H450Z" />
      <g transform="translate(450 236)">
        <g className="g-pintu" style={{ transform: aktif[0] && aktif[1] ? 'scaleX(.16)' : 'none' }}>
          <path className="surat kayu" d="M0 0H92V136H0Z" />
          <path className="garis" d="M46 0V136" />
        </g>
      </g>
      <g transform="translate(496 306) scale(1.400)">
        <Muncul saat={aktif[1] && !aktif[0]}>
          <path className="surat" d="M-18-16H18V22H-18Z" />
          <Ikon nama="gembok" />
        </Muncul>
      </g>
      <g transform="translate(300 60) scale(1.700)">
        <Muncul saat={aktif[1] && !aktif[0]}>
          <Ikon nama="matahari" kelas="ikon sedang" />
        </Muncul>
        <Muncul saat={aktif[1] && aktif[0]}>
          <Ikon nama="bulan" kelas="ikon sedang" />
        </Muncul>
      </g>
      {[392, 578, 632].map((x, i) => (
        <g key={x} transform={`translate(${x} 338)`}>
          <g
            className="g-warga"
            style={{
              transform: aktif[1]
                ? `translateX(${aktif[0] ? [80, -56, -30][i] : 0}px)`
                : 'translateX(330px)',
            }}
          >
            <path className="siluet" d="M-22 34V6Q-22-8 0-8T22 6V34Z" />
            <circle className="rambut" cy="-24" r="16" />
          </g>
          <g transform="translate(0 -72) scale(.800)">
            <Muncul saat={aktif[1] && !aktif[0]}>
              <path className="surat" d="M-24-24H24V20H8L0 32-8 20H-24Z" />
              <Ikon nama="tanya" />
            </Muncul>
          </g>
        </g>
      ))}
      <path className="benang" d="M138 34Q70 10-10 40M138 30V62" />
      <g transform="translate(138 34) scale(.560)">
        <Layang />
      </g>
      <g transform="translate(138 158)">
        <path className="kertas" d="M-110-84H110V104H-110Z" />
        <path className="ikon" d="M-86-56H70M-86 44H86M-86 68H30" />
        <g transform="translate(-44 -6) scale(1.400)">
          <Ikon nama="jam" />
        </g>
        <g transform="translate(36 -6) scale(1.400)">
          <Muncul saat={!aktif[0]}>
            <Ikon nama="matahari" />
          </Muncul>
          <Muncul saat={aktif[0]}>
            <Ikon nama="bulan" />
          </Muncul>
        </g>
        <g transform="translate(76 92) rotate(-14)">
          <Muncul saat={aktif[1]}>
            <circle className="surat aksen" r="34" />
            <g transform="scale(1.200)">
              <Ikon nama="centang" kelas="ikon putih" />
            </g>
          </Muncul>
        </g>
      </g>
    </svg>
  );
}
