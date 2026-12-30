import { useRef } from 'react';
import { Panggung, type IsiPanggung } from './Panggung';
import { usePemutarCerita } from './usePemutarCerita';
import './tokoh.css';

type Langkah = { judul: string; teks: string };

export type CeritaProps = IsiPanggung & {
  /** Kelas pembatas pose dan gerak, misalnya `ev`. Wajib beda tiap adegan. */
  kelas?: string;
  /** Empat keterangan. Waktunya diatur `langkah-1` sampai `langkah-4` di tokoh.css. */
  langkah: [Langkah, Langkah, Langkah, Langkah];
};

/** Gambar, keterangan, dan tombol putar, tanpa pose dan gerak tokoh. Adegan menulisnya sendiri. */
export function KerangkaCerita({ kelas, langkah, ...isi }: CeritaProps) {
  const refPanggung = useRef<SVGSVGElement | null>(null);
  const { sedangBermain, sedangDijeda, labelTombol, sembunyikanTombol, tekanTombol } =
    usePemutarCerita(refPanggung);

  const kelasCerita = ['cerita', kelas, sedangBermain ? 'main' : '', sedangDijeda ? 'jeda' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={kelasCerita}>
      <Panggung refPanggung={refPanggung} {...isi} />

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
