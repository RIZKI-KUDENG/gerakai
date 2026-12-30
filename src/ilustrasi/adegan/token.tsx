import { Kepalan } from '../bagianTokoh';
import { CeritaLepas } from '../KerangkaCerita';
import { JariJepit, Kepala, Layang, Tangan } from '../potongan';
import './token.css';

/** Huruf satu garis, mulai dari kaki kirinya. */
const HURUF = {
  A: 'l13-36 13 36m-21-12h16',
  a: 'm18-24v24m0-12a9 12 0 1 0-18 0a9 12 0 1 0 18 0',
  c: 'm17-20q-3-4-8-4-9 0-9 12t9 12q5 0 8-4',
  i: 'v-24m0-10v.1',
  k: 'v-36m16 12-16 14m5-4 12 14',
  l: 'v-36',
  m: 'v-24m0 8q0-8 8-8t8 8v16m0-16q0-8 8-8t8 8v16',
  o: 'm0-12a9 12 0 1 0 18 0a9 12 0 1 0-18 0',
  u: 'm0-24v16q0 8 9 8t9-8m0-16v24',
};

/** Tiap keping: letak kiri di meja, lebar, lalu huruf dan jaraknya dari tepi. */
const KEPING: [number, number, [keyof typeof HURUF, number][]][] = [
  [240, 98, [['A', 10], ['k', 44], ['u', 70]]],
  [354, 108, [['m', 10], ['a', 52], ['u', 80]]],
  [478, 62, [['c', 12], ['i', 40], ['l', 52]]],
  [540, 68, [['o', 11], ['k', 40]]],
];

/** Laci yang terbuka: tengah, atas, dan lebar. Yang ketiga kosong. */
const LACI = [
  [279, 14, 110],
  [389, 14, 110],
  [334, 94, 220],
  [471.5, 174, 55],
  [581.5, 174, 55],
];

/** Kios huruf tempel: kata yang tidak punya laci disusun dari dua keping. */
export default function AdeganToken() {
  return (
    <CeritaLepas
      kelas="tk"
      tinggi={440}
      label="Layang-layang menemukan keping Aku dan mau, tetapi laci cilok kosong. Jadi cilok disusun dari cil dan ok: tiga kata, empat token."
      langkah={[
        { judul: 'Pesan', teks: 'Aku mau cilok.' },
        { judul: 'AI mencari', teks: 'Laci cilok kosong.' },
        { judul: 'AI memotong', teks: 'Jadi "cil" dan "ok".' },
        { judul: 'Hitung', teks: '3 kata, 4 token.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V400H0Z" />
      <path
        className="surat kayu"
        d="M224 14H664V254H224ZM224 94H664M224 174H664M334 14v80m110-80v240m110-240v240M279 174v80m55-80v80m55-80v80m110-80v80m110-80v80"
      />
      <path
        className="ikon"
        d="M488 58h22m88 0h22M488 138h22m88 0h22M245 218h12m43 0h12m43 0h12m43 0h12m98 0h12m98 0h12"
      />
      {LACI.map(([x, y, lebar], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className="tinta" d={`M${-lebar / 2} 0h${lebar}v80h${-lebar}Z`} />
          {i === 2 && <path className="ikon putih putus" d="M-72 12H72V68H-72Z" />}
          <g className={`g-laci-${i + 1}`}>
            <path className="surat kayu" d={`M${-lebar / 2} 0h${lebar}v80h${-lebar}Z`} />
            <path className="ikon" d={lebar < 60 ? 'M-6 44h12' : 'M-11 44h22'} />
          </g>
        </g>
      ))}

      {/* Pemesan di balik meja */}
      <path className="baju" d="M18 400V364Q22 324 68 318H146Q190 324 194 364V400Z" />
      <g transform="translate(104 330) scale(1.250)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>

      <g transform="translate(222 338)">
        <path className="benang g-benang" d="M0 0Q250-30 388-208" />
      </g>
      <g transform="translate(610 130) scale(.780)">
        <g className="g-layang">
          <Layang />
        </g>
      </g>
      <path className="lengan baju-gelap" d="M176 384 214 350" />
      <g transform="translate(222 338) rotate(-40)">
        <Kepalan />
      </g>

      {/* Pesanan: tiga garis, tiga kata */}
      <g transform="translate(98 70)">
        <g className="g-pesanan">
          <path className="surat" d="M-78-32H78V32H-78Z" />
          <path className="ikon" d="M-60 0H-38M-20 0H2M20 0H60" />
        </g>
      </g>

      <path className="surat kayu" d="M-9 372H689V449H-9Z" />
      <g transform="translate(592 382)">
        <g className="g-tangan">
          <g transform="rotate(-64) scale(.720)">
            <JariJepit />
          </g>
        </g>
      </g>
      {KEPING.map(([x, lebar, huruf], i) => (
        <g key={x} transform={`translate(${x} 306)`}>
          <g className={`g-keping-${i + 1}`}>
            <path className="surat aksen" d={`M0 0h${lebar}v64h${-lebar}Z`} />
            <path className="ikon putih" d={huruf.map(([h, dx]) => `M${dx} 50${HURUF[h]}`).join('')} />
          </g>
        </g>
      ))}
      <path className="ikon g-kata" d="M246 394H332M360 394H456M484 394H602" />
      <g transform="translate(592 382)">
        <g className="g-tangan">
          <g transform="rotate(-64) scale(.720)">
            <Tangan pose="jepit" />
          </g>
        </g>
      </g>
    </CeritaLepas>
  );
}
