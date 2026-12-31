import type { GambarInteraktif } from '../../bab/tipe';
import { Awan, HUJAN, Teropong } from '../adegan/tool-mcp';
import { tulisan } from '../huruf';
import { Ikon } from '../ikon';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Awan hujan dan jam tiga: hasil dari teropong, lalu isi jawaban. */
function Isi({ kelas }: { kelas: string }) {
  return (
    <>
      <path className={kelas} transform="translate(-20 0) scale(1.100)" d={HUJAN} />
      <path className={kelas} transform="translate(18 14) scale(.800)" d={tulisan('3')} />
    </>
  );
}

/**
 * Lantai atas milik model: tertutup, dan yang bisa ia lakukan hanya menulis. Lantai bawah milik
 * aplikasi: menerima keranjang, lalu lengan kuningnya mengarahkan teropong, toolnya.
 * `aktif` = tahap yang sudah lewat: minta, jalankan, hasil, jawab.
 */
export default function GeserKeranjang({ aktif, label }: GambarInteraktif) {
  const ke = aktif.filter(Boolean).length;
  return (
    <svg className="panggung kanvas interaktif tj" viewBox="0 0 680 500" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V464H0Z" />
      <path className="tanah" d="M0 464H680V500H0Z" />
      <g transform="translate(566 92)"><Awan /></g>
      <path className="ikon sedang" d="M516 146 506 172M552 146 542 172M588 146 578 172M624 146 614 172" />

      {/* Lantai atas tanpa jendela ke langit, lantai bawah terbuka ke teropong. Namanya di balok masing-masing. */}
      <path className="latar" d="M32 54H394V256H32Z" />
      <path className="benda" d="M32 300H394V464H32Z" />
      <path className="surat kayu" d="M14 10H412V54H14ZM14 54H32V256H14ZM394 54H412V256H394ZM14 256H262V300H14ZM386 256H412V300H386ZM14 300H32V464H14ZM394 300H412V464H394Z" />
      <path className="ikon" transform="translate(48 45) scale(.780)" d={tulisan('model')} />
      <path className="ikon" transform="translate(48 287) scale(.780)" d={tulisan('aplikasi')} />

      {/* Keranjang turun lewat lubang lantai */}
      <path className="surat benda" d="M312 68a12 12 0 1 0 24 0a12 12 0 1 0-24 0" />
      <g className="g-tali" style={{ transform: `translate(324px, 80px) scaleY(${ke === 2 ? 1 : 0.241})` }}>
        <path className="garis lurus" d="M0 0V278" />
      </g>
      <g className="g-keranjang" style={{ transform: `translate(324px, ${ke === 2 ? 358 : 147}px)` }}>
        <path className="garis" d="M-46 60 0 0 46 60" />
        <g transform="translate(0 34)">
          <Muncul saat={ke === 1 || ke === 2}>
            <path className="kertas" d="M-34-34H34V34H-34Z" />
            <path className="ikon sedang" transform="rotate(-36)" d="M-24-6H2V-11H24V11H2V6H-24Z" />
          </Muncul>
          <Muncul saat={ke === 3}>
            <path className="surat aksen" d="M-44-34H44V34H-44Z" />
            <Isi kelas="ikon sedang putih" />
          </Muncul>
        </g>
        <path className="surat kayu" d="M-54 60H54L44 104H-44Z" />
        <path className="garis-tipis" d="M-49 80H49" />
      </g>

      {/* Pertanyaan pembaca */}
      <path className="surat" d="M48 74H142V142H48Z" />
      <path className="ikon sedang" transform="translate(80 108) scale(1.050)" d={HUJAN} />
      <g transform="translate(120 108) scale(.800)"><Ikon nama="tanya" /></g>

      {/* Jawaban, baru ada setelah hasilnya kembali */}
      <g transform="translate(102 204)">
        <Muncul saat={ke === 4}>
          <path className="kertas" d="M-54-38H54V38H-54Z" />
          <Isi kelas="ikon sedang" />
        </Muncul>
      </g>
      <g transform="translate(228 210) scale(.880)">
        <Muncul saat={ke === 4}>
          <path className="surat aksen" d="M-44-34H44V34H-44Z" />
          <Isi kelas="ikon sedang putih" />
        </Muncul>
      </g>

      {/* Pensil kuning: model. Kerjanya menulis, di lantai atas saja. */}
      <g className="g-pensil" style={{ transform: ke === 4 ? 'translate(166px, 220px) rotate(8deg)' : ke === 1 ? 'translate(290px, 186px) rotate(-30deg)' : 'translate(200px, 210px) rotate(20deg)' }}>
        <path className="surat kayu" d="M0 0-13-32H13Z" />
        <path className="tinta" d="M0 0-5-12H5Z" />
        <path className="kertas" d="M-13-32H13V-116H-13Z" />
        <path className="goresan" d="M-4-34V-114M5-34V-114" />
        <path className="surat benda" d="M-14-130H14V-116H-14Z" />
      </g>

      {/* Teropong: mendongak hanya saat lengan aplikasi menarik pangkalnya */}
      <path className="ikon" transform="translate(544 452) scale(.780)" d={tulisan('tool')} />
      <g transform="translate(490 366)">
        <path className="bangku" d="M0 0-34 98M0 0 34 98M0 0V98" />
        <g className="g-teropong" style={{ transform: `rotate(${ke === 2 ? -69 : 14}deg)` }}><Teropong /></g>
      </g>
      <g className="g-rel" style={{ transform: `translateY(${ke === 2 ? 78 : 0}px)` }}>
        <g className="g-lengan" style={{ transform: `translateX(${ke === 2 ? 40 : 0}px)` }}>
          <path className="kertas" d="M352 344H420V356H352ZM418 332H434V368H418Z" />
        </g>
        <path className="kertas" d="M384 328H422V372H384Z" />
        <path className="goresan" d="M394 342H412M394 358H412" />
      </g>
    </svg>
  );
}
