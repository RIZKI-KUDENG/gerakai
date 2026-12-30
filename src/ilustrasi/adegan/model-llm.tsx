import type { CSSProperties } from 'react';
import { Kepalan } from '../bagianTokoh';
import { CeritaLepas } from '../KerangkaCerita';
import { Ikon } from '../ikon';
import { Kepala, Layang } from '../potongan';
import './model-llm.css';

const HURUF = {
  S: 'M8 13Q4 9 0 9-8 9-8 16-8 22 0 23 8 24 8 30 8 37 0 37-5 37-9 33',
  M: 'M-10 37V10L0 25 10 10V37',
  L: 'M-7 10V36H8',
};
type Ukuran = keyof typeof HURUF;

/** Label ukuran model, seperti label baju. Titik `0 0` di lubangnya. */
export function Label({ ukuran }: { ukuran: Ukuran }) {
  return (
    <>
      <path className="surat aksen" d="M-20-2-8-14H8L20-2V46H-20Z" />
      <path className="ikon putih" d={HURUF[ukuran]} />
      <circle className="latar" cy="-4" r="3.500" />
    </>
  );
}

/** Layang-layang berskala `s`, labelnya menggantung di sudut kanan. */
export function LayangLabel({ ukuran, s }: { ukuran: Ukuran; s: number }) {
  return (
    <>
      <g transform={`scale(${s})`}>
        <Layang />
      </g>
      <path className="benang" d={`M${48 * s} ${-10 * s}v14`} />
      <g transform={`translate(${48 * s} ${18 - 10 * s}) scale(${s > 1 ? 1 : 0.8})`}>
        <Label ukuran={ukuran} />
      </g>
    </>
  );
}

/** Syarat jadwal ronda: gambar, letaknya dari tangan, lalu miringnya. */
const SYARAT = [
  ['kalender', 62, -5, -5],
  ['orang', 122, -15, -14],
  ['bulan', 181, -34, -22],
  ['jam', 236, -62, -30],
  ['silang', 288, -98, -38],
] as const;

function Lembar({ ke }: { ke: number }) {
  return (
    <>
      <path className="surat" d="M-28-22H28V22H-28Z" />
      <g transform="scale(.850)">
        <Ikon nama={SYARAT[ke][0]} />
      </g>
    </>
  );
}

/** Lima syarat di satu tali: terlalu berat untuk layang-layang kecil, ringan untuk yang besar. */
export default function AdeganModelLlm() {
  return (
    <CeritaLepas
      kelas="md"
      tinggi={440}
      label="Pembaca menggantungkan lima syarat jadwal ronda di tali layang-layang kecil berlabel S. Talinya turun dan dua syarat jatuh. Pembaca memeriksa, lalu memakai layang-layang besar berlabel L, dan kelima syarat terangkat."
      langkah={[
        { judul: 'Suruh', teks: 'Buat jadwal ronda.' },
        { judul: 'AI kecil', teks: 'Dua syarat lepas.' },
        { judul: 'Periksa', teks: 'Kok tinggal tiga?' },
        { judul: 'Ganti', teks: 'Pakai yang besar.' },
      ]}
    >
      <path className="dinding" d="M0 0H680V400H0Z" />
      <path className="kayu" d="M0 400H680V440H0Z" />
      <path className="baju" d="M18 400V364Q22 324 68 318H146Q190 324 194 364V400Z" />
      <g transform="translate(104 330) scale(1.250)">
        <g className="g-kepala">
          <Kepala />
        </g>
      </g>

      {/* Pasak di dinding: yang kecil digantung di sini, siap dipakai lagi */}
      <circle className="surat kayu" cx="620" cy="262" r="6" />
      <g transform="translate(620 300)">
        <g className="g-simpan">
          <LayangLabel ukuran="S" s={0.62} />
        </g>
      </g>

      {/* Tali, layang-layang, dan syaratnya satu kesatuan yang berputar di tangan */}
      <g transform="translate(214 338)">
        <g className="g-benang">
          <path className="benang" d="M0 0Q206-8 376-178" />
          <g transform="translate(376 -178)">
            <g className="g-kecil">
              <LayangLabel ukuran="S" s={0.62} />
            </g>
            <g className="g-besar">
              <LayangLabel ukuran="L" s={1.5} />
            </g>
          </g>
          {SYARAT.map(([nama, x, y, miring], ke) => (
            <g key={nama} transform={`translate(${x} ${y})`}>
              <g
                className={`g-lembar-${ke}`}
                style={{ '--tangan': `${-x}px, ${-y}px` } as CSSProperties}
              >
                <g transform={`rotate(${miring})`}>
                  <Lembar ke={ke} />
                </g>
              </g>
            </g>
          ))}
        </g>
      </g>
      {[3, 4].map((ke) => (
        <g key={ke} transform={ke === 3 ? 'translate(456 398)' : 'translate(534 404)'}>
          <g className={`g-jatuh-${ke}`}>
            <Lembar ke={ke} />
          </g>
        </g>
      ))}
      <path className="lengan baju-gelap" d="M176 384 206 350" />
      <g transform="translate(214 338) rotate(-40)">
        <Kepalan />
      </g>
    </CeritaLepas>
  );
}
