import type { GambarInteraktif } from '../../bab/tipe';
import { Catatan, Syarat } from '../adegan/konteks';
import { Ikon } from '../ikon';
import { Layang, Muncul } from '../potongan';
import '../tokoh.css';

/** Empat tempat di kaca. */
const TEMPAT = [304, 402, 500, 598];
const Y = 238;
const LUAR = [292, 350] as const;

/** Untuk tiap keadaan: nomor tempat tiap kertas; -1 berarti tidak ada, 9 berarti jatuh ke lantai. */
const LETAK: Record<string, number[]> = {
  syarat: [0, -1, 9, 0],
  kalender: [-1, -1, 0, 1],
  warga: [1, -1, 1, 2],
  ayam: [-1, -1, 2, 3],
  baru: [2, 1, 3, -1],
};

/** Ponsel tetap memuat semuanya; yang dibaca AI hanya yang menempel di kaca. */
export default function PilihPenuh({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  const kertas = {
    syarat: <Syarat s={0.94} />,
    kalender: <Catatan ai ikon="kalender" s={0.94} />,
    warga: <Catatan ikon="warga" s={0.94} />,
    ayam: <Catatan ai ikon="ayam" s={0.94} />,
    baru: <Catatan ikon="tanya" s={0.94} />,
  };
  return (
    <svg className="panggung kanvas interaktif kh" viewBox="0 0 680 410" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V380H0Z" />
      <path className="kayu" d="M0 380H680V410H0Z" />

      <path className="surat kayu" d="M238 20H664V304H238Z" />
      <path className="surat benda" d="M250 32H652V292H250Z" />
      <path className="benang" d="M178 60Q340 150 560 98" />
      <g transform="translate(560 98) scale(.850)"><Layang /></g>
      <path className="kayu" d="M250 174H652V183H250Z" />
      <path className="goresan putus" d={TEMPAT.map((x) => `M${x - 42} ${Y - 42}h84v84h-84Z`).join('')} />

      {/* Ponsel pembaca: riwayatnya tidak berubah */}
      <path className="surat benda" d="M42 16H176Q192 16 192 32V396H26V32Q26 16 42 16Z" />
      <path className="latar" d="M36 40H182V396H36Z" />
      <g transform="translate(148 74)"><Syarat s={0.56} /></g>
      <path className="kertas" d="M46 112H122V142H46Z" />
      <path className="surat" d="M96 154H174V184H96Z" />
      <path className="kertas" d="M46 196H122V226H46Z" />
      <path className="ikon" d="M58 127H108M110 169H160M58 211H94" />
      <path className="surat" d="M46 334H172V372H46Z" />
      <g transform="translate(66 353) scale(.800)"><Muncul saat={ke !== 3}><path className="ikon" d="M-6 0H56" /></Muncul></g>
      <g transform="translate(109 316)">
        <Muncul saat={ke === 3}>
          <path className="surat kayu" d="M-32-26H32V34H-32Z" />
          <path className="bangku" d="M-18-26V-42a18 18 0 0 1 36 0V-26M0-4V12" />
        </Muncul>
      </g>

      {Object.entries(kertas).map(([nama, gambar]) => {
        const t = LETAK[nama][ke];
        const [x, y] = t === 9 ? LUAR : [TEMPAT[Math.max(t, 0)], Y];
        return (
          <g key={nama} className="g-kertas" style={{ transform: `translate(${x}px, ${y}px) rotate(${t === 9 ? -14 : 0}deg)` }}>
            <Muncul saat={t >= 0}>{gambar}</Muncul>
          </g>
        );
      })}
      <g transform={`translate(${TEMPAT[0]} ${Y})`}>
        <Muncul saat={ke === 1}>
          <path className="kertas" d="M-43-43H43V43H-43Z" />
          <path className="ikon" d="M-28-28H28M-28-12H28M-28 4H-8" />
          <g transform="translate(16 18) scale(.850)"><Ikon nama="tanya" /></g>
        </Muncul>
      </g>
    </svg>
  );
}
