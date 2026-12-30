import type { GambarInteraktif } from '../../bab/tipe';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Dari balik bahu menghadap monitor: layar dan benda bantu berganti sesuai gejala yang dipilih. */
export default function PilihRusak({ aktif, label }: GambarInteraktif) {
  return (
    <svg className="panggung kanvas interaktif wr" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V346H0Z" />
      <path className="kayu" d="M0 346H680V364H0Z" />
      <path className="surat benda" d="M30 28Q30 6 52 6H458Q480 6 480 28V306H30ZM214 306V346H298V306" />
      <path className="latar" d="M42 48H468V294H42Z" />
      <path className="garis" d="M58 32h.1M72 32h.1M86 32h.1" />
      <g className="g-gejala" style={{ opacity: aktif[0] ? 1 : 0 }}>
        <path className="ikon" d="M84 74 70 86 84 98M98 86H190M206 74 220 86 206 98M106 122 92 134 106 146M120 134H330M346 122 360 134 346 146M106 170 92 182 106 194M120 182H260M276 170 290 182 276 194M84 218 70 230 84 242M98 230H150M166 218 180 230 166 242" />
      </g>
      <g className="g-gejala" style={{ opacity: aktif[1] ? 1 : 0 }}>
        <path className="surat putus" d="M70 74H440V270H70Z" />
      </g>
      <g className="g-gejala" style={{ opacity: aktif[2] ? 1 : 0 }}>
        <path className="kertas muda" d="M90 116H300V256H90Z" />
        <path className="ikon" d="M112 176H270M112 204H240M112 232H270" />
        <g transform="rotate(9 250 120)">
          <path className="kertas" d="M130 84H440V136H130Z" />
          <path className="ikon" d="M160 110H400" />
        </g>
        <path className="tombol" d="M330 214H470V250H330Z" transform="rotate(-14 400 230)" />
      </g>
      <path className="benang" d="M584 84Q540 170 584 216" />
      <g transform="translate(584 88)">
        <g className="g-layang" style={{ transform: `rotate(${aktif[0] ? -12 : aktif[1] ? 0 : 12}deg)` }}>
          <Layang />
        </g>
      </g>
      <g transform="translate(584 250)">
        <Muncul saat={aktif[0]}>
          <path className="surat aksen" d="M-66-30H66V30H-66Z" />
          <path className="ikon putih" d="M-46 14h.5M-34-16V14M-34 3Q-22-11-22 3V14M-8-15V9Q-8 14-2 14M-14-6H0M12-7V14M12 1Q22-13 22 1V14M22 1Q32-13 32 1V14M46-16V14" />
        </Muncul>
        <Muncul saat={aktif[1]}>
          <path className="kertas" d="M-46-54H46V84H-46Z" />
          <path className="ikon" d="M-22-34-32-24-22-14M-10-24H30M-30 6H30M-30 26H14M22 46 32 56 22 66M10 56H-30" />
        </Muncul>
        <Muncul saat={aktif[2]}>
          <path className="surat" d="M-60-44H60V44H-60Z" />
          <path className="kertas muda" d="M-44-10H12V32H-44Z" />
          <path className="kertas" d="M-28-30H46V-10H-28Z" />
          <path className="ikon" d="M-74-40V-58H-54M54-58H74V-40M74 40V58H54M-54 58H-74V40" />
        </Muncul>
      </g>
      <path className="baju" d="M130 420Q140 372 256 372T382 420Z" />
      <path className="rambut" d="M200 356C184 300 214 270 256 270 304 270 326 300 312 356 300 388 212 388 200 356Z" />
    </svg>
  );
}
