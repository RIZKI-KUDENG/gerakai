import type { GambarInteraktif } from '../../bab/tipe';
import { tulisan } from '../huruf';
import { Muncul } from '../potongan';
import '../tokoh.css';
import './embedding-angka.css';

/** Titik tengah peta dan panjang satu angka. */
const TENGAH = [340, 232] as const;
const [LX, LY] = [58, 39];

/** Angka contoh [manis, cair], sama dengan yang tertulis di isi bab. */
const MAKANAN = {
  kerupuk: [-4, -3],
  donat: [4, -3],
  teh: [3, 4],
  bakso: [-3, 4],
  soto: [-4, 3],
} as const;

/** Geser sedikit saat bertumpuk supaya terlihat ada lebih dari satu benda. */
const TUMPUK = { kerupuk: [18, 26], donat: [-18, 12], teh: [14, -12], bakso: [-14, -10], soto: [0, 2] } as const;

const GAMBAR = {
  soto: (
    <>
      <path className="surat aksen" d="M-36-8H36Q34 26 0 26T-36-8Z" />
      <path className="ikon tipis" d="M-10-18q-5-6 0-13M8-18q-5-6 0-13" />
    </>
  ),
  bakso: (
    <>
      <path className="surat kayu" d="M-24-10a11 11 0 1 1 22 0ZM-6-12a11 11 0 1 1 22 0ZM10-9a9 9 0 1 1 18 0Z" />
      <path className="surat benda" d="M-36-8H36Q34 26 0 26T-36-8Z" />
    </>
  ),
  kerupuk: (
    <>
      <path className="surat" d="M-30 0q-4-14 8-18 6-14 20-8 14-6 20 6 14 4 10 18 4 14-10 18-8 12-20 6-14 6-20-6-12-4-8-16Z" />
      <path className="ikon tipis" d="M-16 2q0-14 14-14T14 0 2 12-8 2 2-2" />
    </>
  ),
  teh: (
    <>
      <path className="ikon tipis" d="M6-26 14-48" />
      <path className="surat benda" d="M-22-30H22L16 30H-16Z" />
      <path className="kayu" d="M-18-10H18L14 26H-14Z" />
      <path className="ikon tipis" d="M-9-4H1V6H-9ZM3 8H11V16H3Z" />
    </>
  ),
  donat: (
    <>
      <path className="surat kayu" d="M-32 0a32 26 0 1 0 64 0a32 26 0 1 0-64 0M-9-2a9 7 0 1 0 18 0a9 7 0 1 0-18 0" fillRule="evenodd" />
      <path className="ikon tipis" d="M-20-8l5-4M-2-18h6M18-8l4 4M-18 10l5 3M8 16l6-3" />
    </>
  ),
};

/** Makin banyak angka, makin jelas siapa tetangga siapa. Letaknya dihitung dari angka di isi bab. */
export default function GeserAngka({ aktif: [manis, cair], label }: GambarInteraktif) {
  return (
    <svg className="panggung kanvas interaktif eq" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V440H0Z" />
      <path
        className="garis-tipis"
        d={`${[-4, -3, -2, -1, 1, 2, 3, 4].map((i) => `M${TENGAH[0] + i * LX} 46V418`).join('')}${[-4, -3, -2, -1, 1, 2, 3, 4].map((i) => `M50 ${TENGAH[1] - i * LY}H630`).join('')}`}
        style={{ opacity: 0.12 }}
      />
      {/* Dua arah, masing-masing dengan nama dan gambarnya. Hanya yang sedang dipakai yang tampil */}
      <g transform={`translate(${TENGAH[0]} ${TENGAH[1]})`}>
        <g className="g-manis" style={{ transform: `scaleX(${manis ? 1 : 0})` }}>
          <path className="garis" d="M-286 0H286M272-10 286 0 272 10" />
        </g>
        <g className="g-cair" style={{ transform: `scaleY(${cair ? 1 : 0})` }}>
          <path className="garis" d="M0 186V-190M-10-176 0-190 10-176" />
        </g>
        <g transform="translate(288 -36)">
          <Muncul saat={manis}>
            <path className="dinding" d="M-46-24H46V8H-46Z" />
            <path className="ikon" transform="scale(.620)" d={tulisan('manis', -63)} />
            <path className="surat" transform="translate(0 -42)" d="M-11 0a11 11 0 1 0 22 0a11 11 0 1 0-22 0M-11 0-23-9V9ZM11 0 23-9V9Z" />
          </Muncul>
        </g>
        <g transform="translate(28 -184)">
          <Muncul saat={cair}>
            <path className="dinding" d="M16-20H78V22H16Z" />
            <path className="ikon" transform="translate(22 12) scale(.620)" d={tulisan('cair')} />
            <path className="surat benda" d="M0-17Q15 3 11 9 7 17 0 17T-11 9Q-15 3 0-17Z" />
          </Muncul>
        </g>
      </g>
      {/* Hasil hitungan: dua tetangga dilingkari */}
      <g transform={`translate(${TENGAH[0] - 3.5 * LX} ${TENGAH[1] - 3.5 * LY - 6})`}>
        <Muncul saat={cair}>
          <path className="rute tipis" d="M-84 18a84 66 0 1 0 168-24a84 66 0 1 0-168 24" />
        </Muncul>
      </g>
      {(Object.keys(MAKANAN) as (keyof typeof MAKANAN)[]).map((nama) => {
        const [m, c] = MAKANAN[nama];
        const [tx, ty] = TUMPUK[nama];
        const x = TENGAH[0] + (manis ? m * LX : tx);
        const y = TENGAH[1] - (cair ? c * LY : -ty);
        return (
          <g key={nama} className="g-makanan" style={{ transform: `translate(${x}px, ${y}px)` }}>
            {GAMBAR[nama]}
          </g>
        );
      })}
    </svg>
  );
}
