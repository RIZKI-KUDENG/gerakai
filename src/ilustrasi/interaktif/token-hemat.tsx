import type { GambarInteraktif } from '../../bab/tipe';
import { JariJepit, Layang, Muncul, Tangan } from '../potongan';
import '../tokoh.css';

/** Struk: bagian ungu tulisan pembaca, bagian kuning balasan AI. Yang dipendekkan tertarik ke mesin. */
export default function SamarHemat({ aktif, label }: GambarInteraktif) {
  const [kirim, jawab, versi] = aktif.map(Number);
  const naik = { transform: `translateY(${-110 * kirim}px)` };
  const ikut = { transform: `translateY(${-110 * kirim - 60 * jawab - 40 * versi}px)` };
  return (
    <svg className="panggung kanvas interaktif th" viewBox="0 0 680 430" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V384H0Z" />
      <path className="kayu" d="M0 384H680V430H0Z" />
      <path className="benang" d="M452 60Q520 110 590 76" />

      {/* svg di dalam svg memotong bagian yang sudah masuk ke mesin */}
      <svg y="100" width="680" height="330" viewBox="0 100 680 330">
      <g className="g-balasan" style={ikut}>
        <g transform="translate(402 392) rotate(180) scale(.900 -.900)">
          <JariJepit />
        </g>
        <path
          className="kertas"
          d="M262 96H402V430L390 418 378 430 367 418 355 430 344 418 332 430 320 418 309 430 297 418 285 430 274 418 262 430Z"
        />
        <path
          className="ikon"
          d="M284 270H380M284 292H352M284 314H372M284 336H330M284 358H380M284 380H344M284 402H362"
        />
        <g transform="translate(402 392) rotate(180) scale(.900 -.900)">
          <Tangan pose="jepit" lengan={-14} />
        </g>
      </g>
      <g className="g-kiriman" style={naik}>
        <path className="surat aksen" d="M262 90H402V248H262Z" />
        <path className="ikon putih" d="M284 178H380M284 202H346M284 226H366" />
      </g>
      </svg>

      <path className="surat benda" d="M214 20H450V104H214Z" />
      <path className="surat" d="M236 36H326V72H236Z" />
      <path className="ikon" d="M350 44h.1M374 44h.1M398 44h.1M422 44h.1M350 66h.1M374 66h.1M398 66h.1M422 66h.1M246 104H418" />

      <g transform="translate(596 74) scale(.760)">
        <Layang />
      </g>
      {/* Keranjang terisi setelah struknya pendek: yang diperlukan tetap terbawa */}
      <g transform="translate(118 300)">
        <Muncul saat={aktif.every(Boolean)}>
          <path className="surat" d="M-44 8V-34L-36-46V-62H-22V-46L-14-34V8ZM-10 8a24 24 0 0 1 48 0Z" />
          <path className="ikon" d="M22-16Q30-40 50-44M22-16Q18-36 6-44" />
        </Muncul>
      </g>
      <path className="surat kayu" d="M46 306H190L172 384H64Z" />
      <path className="goresan" d="M56 332H180M61 358H175M94 306 98 384M142 306 138 384" />
    </svg>
  );
}
