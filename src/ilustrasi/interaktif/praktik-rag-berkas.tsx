import type { GambarInteraktif } from '../../bab/tipe';
import { tulisan } from '../huruf';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Dokumen yang dipilih berpindah ke map yang akan dibaca. */
export default function PilihBerkas({ aktif, label }: GambarInteraktif) {
  const lengkap = aktif.every(Boolean);
  const posisi = [
    { x: 176, y: 140 },
    { x: 340, y: 140 },
    { x: 504, y: 140 },
  ];
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V388H0Z" />
      <path className="tanah" d="M0 388H680V440H0Z" />
      <path className="kayu" d="M72 328H608V346H72ZM94 346H110V388H94ZM570 346H586V388H570Z" />
      {/* Map kerja menerima hanya dokumen yang dipilih. */}
      <path className="surat benda" d="M208 208H472V316H208Z" />
      <path className="surat kayu" d="M224 224H456V302H224Z" />
      <path className="ikon" d="M258 248H422M258 274H392" />
      <Muncul saat={lengkap}>
        <circle className="surat aksen" cx="438" cy="224" r="24" />
        <path className="ikon putih tipis" d="M426 224 435 233 451 214" />
      </Muncul>
      {posisi.map(({ x, y }, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path className="rute putus" d="M0 44Q0 118 0 168" />
          <path className="surat" d="M-56-48H56V48H-56Z" />
          <path className="surat aksen" d="M-56-48H56V-30H-56Z" />
          {i === 0 ? (
            <path className="ikon" transform="translate(-40 10) scale(.48)" d={tulisan('2026')} />
          ) : i === 1 ? (
            <>
              <path className="ikon" d="M-26-8H26M-26 10H26M-26 28H12" />
              <path className="ikon tipis" d="M-32-15H32" />
            </>
          ) : (
            <path className="ikon" d="M-30-13H30M-30 2H30M-30 17H30M-30 32H12" />
          )}
          <Muncul saat={!aktif[i]}>
            <path className="surat benda" d="M-61-53H61V53H-61Z" />
            <path className="ikon" d="M-32-9H32M-32 8H32M-32 25H12" />
          </Muncul>
          <Muncul saat={aktif[i]}>
            <path className="surat aksen" d="M-58 74H58V112H-58Z" />
            <path className="ikon putih" d="M-38 93H38" />
          </Muncul>
        </g>
      ))}
      <path className="kayu" d="M300 62H380V78H300Z" />
      <path className="surat" d="M316 78H364V128H316Z" />
      <path className="ikon" d="M328 96H352M328 110H352" />
    </svg>
  );
}
