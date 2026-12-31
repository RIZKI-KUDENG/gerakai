import type { GambarInteraktif } from '../../bab/tipe';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import { Lantai, TiupLilin } from '../sela/edit-video-ujung';
import '../tokoh.css';

const Y = [84, 200, 316];

/** Tiga aplikasi di ponsel. Di kanan terlihat apa yang berubah pada videonya. */
export default function PilihAlat({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  return (
    <svg className="panggung kanvas interaktif ea" viewBox="0 0 680 400" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V400H0Z" />
      <path className="surat benda" d="M48 10H192Q210 10 210 28V372Q210 390 192 390H48Q30 390 30 372V28Q30 10 48 10Z" />
      <path className="latar" d="M42 28H198V372H42Z" />
      <path className="surat dinding" d="M80 44H160V124H80Z" />
      <path className="ikon" d="M88 114 110 84 124 100 134 90 152 114M136 64h.5" />
      <path className="surat benda" d="M80 160H160V240H80Z" />
      <path className="kertas" d="M80 276H160V356H80Z" />
      <g transform="translate(120 200) scale(1.300)"><Ikon nama="gunting" /></g>
      <g transform="translate(120 316) scale(1.300)"><Ikon nama="obrolan" /></g>
      <g className="g-pilih" style={{ transform: `translateY(${Y[ke]}px)` }}>
        <path className="batas" d="M68-52H172V52H68ZM172 0H232M218-14 232 0 218 14" />
      </g>

      {/* Potong: sama seperti adegan `ujung`, momennya tinggal dan kedua ujungnya jatuh */}
      <g transform="translate(450 150)">
        <Muncul saat={ke === 0}>
          <g transform="translate(-74 0) scale(.436)"><g id="ea-lilin"><TiupLilin /></g></g>
          <use href="#ea-lilin" transform="translate(74 0) scale(.436)" />
          <path className="batas" d="M-152-54H152V54H-152Z" />
          <g transform="translate(-130 156) rotate(-14) scale(.360)"><g id="ea-lantai"><Lantai /></g></g>
          <use href="#ea-lantai" transform="translate(134 156) rotate(12) scale(.360)" />
        </Muncul>
      </g>

      {/* Gabung: tiga klip berbeda menempel, AI menambah teks di bawahnya */}
      <g transform="translate(450 180)">
        <Muncul saat={ke === 1}>
          <path className="surat" d="M-186-64H186V64H-186Z" />
          <path className="surat dinding" d="M-186-64H-62V64H-186Z" />
          <path className="surat benda" d="M-62-64H62V64H-62Z" />
          <path className="surat kayu" d="M62-64H186V64H62Z" />
          {(['papan', 'mangkuk', 'orang'] as const).map((ikon, i) => (
            <g key={ikon} transform={`translate(${(i - 1) * 124} -4) scale(1.900)`}>
              <Ikon nama={ikon} kelas="ikon sedang" />
            </g>
          ))}
          <path className="kertas" d="M-150 92H-20V132H-150ZM20 92H150V132H20Z" />
          <path className="ikon" d="M-132 112H-60M38 112H130" />
        </Muncul>
      </g>

      {/* Cari ide: chatbot hanya menulis daftar, klipnya belum berubah */}
      <g transform="translate(450 190)">
        <Muncul saat={ke === 2}>
          <path className="kertas" d="M-130-160H130V60H-130Z" />
          {(['papan', 'mangkuk', 'orang'] as const).map((ikon, i) => (
            <g key={ikon} transform={`translate(-84 ${i * 66 - 116})`}><Ikon nama={ikon} /></g>
          ))}
          <path className="ikon" d="M-40-124H96M-40-106H50M-40-58H76M-40-40H96M-40 8H60M-40 26H90" />
          {(['dinding', 'benda', 'kayu'] as const).map((warna, i) => (
            <path key={warna} className={`surat ${warna}`} d="M-50-30H50V30H-50Z" transform={`translate(${(i - 1) * 134} ${[134, 146, 132][i]}) rotate(${[-9, 6, -5][i]})`} />
          ))}
        </Muncul>
      </g>
    </svg>
  );
}
