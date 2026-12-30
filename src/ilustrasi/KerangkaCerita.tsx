import { useRef, type ReactNode, type RefObject } from 'react';
import { Panggung, type IsiPanggung } from './Panggung';
import { usePemutarCerita } from './usePemutarCerita';
import './tokoh.css';

type Langkah = { judul: string; teks: string };

type Keterangan = {
  /** Kelas pembatas pose dan gerak, misalnya `ev`. Wajib beda tiap adegan. */
  kelas?: string;
  /** Empat keterangan. Waktunya diatur `langkah-1` sampai `langkah-4` di tokoh.css. */
  langkah: [Langkah, Langkah, Langkah, Langkah];
};

export type CeritaProps = IsiPanggung & Keterangan;

/** Tokoh utuh, keterangan, dan tombol putar, tanpa pose dan gerak. Adegan menulisnya sendiri. */
export function KerangkaCerita({ kelas, langkah, ...isi }: CeritaProps) {
  return (
    <Bingkai kelas={kelas} langkah={langkah}>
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
  label,
  tinggi,
  children,
}: Keterangan & { label: string; tinggi: number; children: ReactNode }) {
  return (
    <Bingkai kelas={kelas} langkah={langkah}>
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
  children,
}: Keterangan & { children: (ref: RefObject<SVGSVGElement | null>) => ReactNode }) {
  const refPanggung = useRef<SVGSVGElement | null>(null);
  const { sedangBermain, sedangDijeda, labelTombol, sembunyikanTombol, tekanTombol } =
    usePemutarCerita(refPanggung);

  const kelasCerita = ['cerita', kelas, sedangBermain ? 'main' : '', sedangDijeda ? 'jeda' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={kelasCerita}>
      {children(refPanggung)}

      <figcaption>
        <ol className="langkah">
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
