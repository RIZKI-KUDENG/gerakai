import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Panggung, type IsiPanggung } from './Panggung';
import { usePemutarCerita } from './usePemutarCerita';
import './tokoh.css';

type Langkah = { judul: string; teks: string };

type Keterangan = {
  /** Kelas pembatas pose dan gerak, misalnya `ev`. Wajib beda tiap adegan. */
  kelas?: string;
  /** Dua sampai empat keterangan. Waktu bergantinya diatur menurut jumlahnya di tokoh.css. */
  langkah: [Langkah, Langkah] | [Langkah, Langkah, Langkah] | [Langkah, Langkah, Langkah, Langkah];
  /** Lama satu putaran, 8 sampai 11 detik. Bawaannya 10. */
  detik?: number;
};

export type CeritaProps = IsiPanggung & Keterangan;

/** Tokoh utuh, keterangan, dan tombol putar, tanpa pose dan gerak. Adegan menulisnya sendiri. */
export function KerangkaCerita({ kelas, langkah, detik, ...isi }: CeritaProps) {
  return (
    <Bingkai kelas={kelas} langkah={langkah} detik={detik}>
      {(ref) => <Panggung refPanggung={ref} {...isi} />}
    </Bingkai>
  );
}

/**
 * Sama, tetapi gambarnya bebas: close-up tangan, surat besar, atau layang-layang saja. Rangkai dari
 * potongan.tsx. Harus ada satu elemen `g-benang` yang bergerak, karena akhir geraknya menandai
 * cerita selesai.
 */
export function CeritaLepas({
  kelas,
  langkah,
  detik,
  label,
  tinggi,
  children,
}: Keterangan & { label: string; tinggi: number; children: ReactNode }) {
  return (
    <Bingkai kelas={kelas} langkah={langkah} detik={detik}>
      {(ref) => (
        <svg
          ref={ref}
          className="panggung kanvas"
          viewBox={`0 0 680 ${tinggi}`}
          role="img"
          aria-label={label}
        >
          {children}
        </svg>
      )}
    </Bingkai>
  );
}

function Bingkai({
  kelas,
  langkah,
  detik = 10,
  children,
}: Keterangan & { children: (ref: RefObject<SVGSVGElement | null>) => ReactNode }) {
  const refPanggung = useRef<SVGSVGElement | null>(null);
  const { sedangBermain, sedangDijeda, labelTombol, sembunyikanTombol, tekanTombol } =
    usePemutarCerita(refPanggung);

  const kelasCerita = ['cerita', kelas, sedangBermain ? 'main' : '', sedangDijeda ? 'jeda' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={kelasCerita} style={{ '--detik': `${detik}s` } as CSSProperties}>
      {children(refPanggung)}

      <figcaption>
        <ol className={`langkah babak-${langkah.length}`}>
          {langkah.map(({ judul, teks }, i) => (
            <li key={judul} className={`l-${i + 1}`}>
              <b>{judul}</b> {teks}
            </li>
          ))}
        </ol>
        <button className="putar" type="button" hidden={sembunyikanTombol} onClick={tekanTombol}>
          {labelTombol}
        </button>
      </figcaption>
    </figure>
  );
}
