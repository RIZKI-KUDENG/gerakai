import type { GambarInteraktif } from '../../bab/tipe';
import { Layang } from '../potongan';
import '../tokoh.css';

/**
 * Untuk tiap pilihan: jumlah huruf tiap kata, lalu jumlah huruf tiap keping. Potongannya hasil
 * Tokenizer OpenAI, sama dengan yang tertulis di isi/token.ts.
 */
const TULISAN: [number[], number[]][] = [
  [[5, 5, 2, 6], [3, 2, 5, 2, 5, 1]],
  [[3, 3, 1, 4], [1, 2, 1, 2, 1, 2, 1, 1]],
  [[5, 6, 3, 5], [3, 2, 6, 3, 3, 1, 1]],
  [[3, 2, 4, 9], [3, 2, 4, 8, 1]],
];
/** Lebar satu huruf di pita. */
const HURUF = 21;

const panjang = (kata: number[]) => kata.reduce((a, b) => a + b, kata.length - 1) * HURUF;

/** Rak bertempat sama lebar: tiap keping memakai satu tempat, sependek apa pun. */
export default function PilihKeping({ aktif, label }: GambarInteraktif) {
  const [kata] = TULISAN[aktif.indexOf(true)];
  const ujung = 24 + panjang(kata);
  let x = 24;
  const garis = kata.map((n) => {
    const d = `M${x + 5} 84H${x + n * HURUF - 5}`;
    x += (n + 1) * HURUF;
    return d;
  });
  return (
    <svg className="panggung kanvas interaktif tr" viewBox="0 0 680 350" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V350H0Z" />

      <path className="benang" d="M24 84H622" />
      {/* Pita tulisan keluar dari tepi kiri, jadi panjangnya cukup diatur dengan menggesernya */}
      <g className="g-pita" style={{ transform: `translateX(${ujung + 14}px)` }}>
        <path className="surat" d="M-600 48H0V120H-600Z" />
      </g>
      <path className="ikon" d={garis.join('')} />
      <g transform="translate(622 84) scale(.800)">
        <Layang />
      </g>

      <path className="surat kayu" d="M20 196H660V322H20Z" />
      <path
        className="surat"
        d={Array.from({ length: 10 }, (_, i) => `M${34 + i * 62} 210h54v84h-54Z`).join('')}
      />
      {TULISAN.map(([, keping], i) => (
        <g key={i} transform="translate(340 292)">
          <g className="g-deret" style={{ transform: aktif[i] ? 'none' : 'scaleY(0)' }}>
            <path
              className="surat aksen"
              d={keping
                .map((n, ke) => {
                  const lebar = 5 * n + 8;
                  return `M${-279 + ke * 62 - lebar / 2}-72h${lebar}v72h${-lebar}Z`;
                })
                .join('')}
            />
          </g>
        </g>
      ))}

      {/* Patokan: sampai di sini kalau ditulis biasa */}
      <path className="bangku" d="M402 184V334" />
    </svg>
  );
}
