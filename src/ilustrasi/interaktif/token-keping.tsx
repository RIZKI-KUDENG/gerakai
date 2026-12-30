import type { GambarInteraktif } from '../../bab/tipe';
import { lebarTulisan, tulisan } from '../huruf';
import '../tokoh.css';

/** Tulisan aslinya dan kepingnya. Potongannya hasil Tokenizer OpenAI, sama dengan isi/token.ts. */
const TULISAN: [string, string[]][] = [
  ['Besok makan di rumah.', ['Bes', 'ok', 'makan', 'di', 'rumah', '.']],
  ['Bsk mkn d rmh.', ['B', 'sk', 'm', 'kn', 'd', 'rm', 'h', '.']],
  ['Sesuk mangan ing omah.', ['Ses', 'uk', 'mangan', 'ing', 'oma', 'h', '.']],
  ['Eat at home tomorrow.', ['Eat', 'at', 'home', 'tomorrow', '.']],
];
/** Delapan lubang, dua baris. */
const LUBANG = Array.from({ length: 8 }, (_, i) => [112 + (i % 4) * 152, 208 + (i >> 2) * 128]);
const oval = (x: number, y: number) => `M${x - 73} ${y}a73 56 0 1 0 146 0a73 56 0 1 0-146 0`;

/** Cetakan kue cubit: tiap keping memakai satu lubang, sependek apa pun hurufnya. */
export default function PilihKeping({ aktif, label }: GambarInteraktif) {
  const ke = aktif.indexOf(true);
  return (
    <svg className="panggung kanvas interaktif tr" viewBox="0 0 680 420" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V420H0Z" />

      <path className="surat" d="M20 20H660V100H20Z" />
      {/* Cetakan bergagang */}
      <path className="surat kayu" d="M2 246H40V298H2ZM640 246H678V298H640Z" />
      <path className="surat benda" d="M44 128H636Q656 128 656 148V396Q656 416 636 416H44Q24 416 24 396V148Q24 128 44 128Z" />
      <path className="surat" d={LUBANG.map(([x, y]) => oval(x, y)).join('')} />
      {LUBANG.map(([x, y], i) => (
        <g key={x + y} transform={`translate(${x} ${y})`}>
          <g
            className={i < TULISAN[ke][1].length ? 'g-muncul ya' : 'g-muncul'}
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <path className="tombol" d={oval(0, 0)} />
          </g>
        </g>
      ))}

      {TULISAN.map(([asli, keping], i) => (
        <g key={asli} className="g-tulisan" style={{ opacity: Number(i === ke) }}>
          <path className="ikon" d={tulisan(asli)} transform="translate(44 72) scale(.980)" />
          {keping.map((teks, n) => {
            const lebar = lebarTulisan(teks, 9);
            const skala = Math.min(1, 126 / lebar);
            return (
              <path
                key={n}
                className="ikon putih"
                d={tulisan(teks, -lebar / 2, 9)}
                transform={`translate(${LUBANG[n][0]} ${LUBANG[n][1] + 14 * skala}) scale(${skala})`}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}
