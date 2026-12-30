import { useRef, type ReactNode } from 'react';
import { Panggung } from './Panggung';
import { usePemutarCerita } from './usePemutarCerita';
import './tokoh.css';

type Langkah = { judul: string; teks: string };

type CeritaProps = {
  label: string;
  /** Empat keterangan. Waktunya diatur `langkah-1` sampai `langkah-4` di tokoh.css. */
  langkah: [Langkah, Langkah, Langkah, Langkah];
  surat: ReactNode;
  bendera: ReactNode;
};

/** Satu ilustrasi lengkap: gambar, keterangan, dan tombol putar. */
export function Cerita({ label, langkah, surat, bendera }: CeritaProps) {
  const refPanggung = useRef<SVGSVGElement | null>(null);
  const { sedangBermain, sedangDijeda, labelTombol, sembunyikanTombol, tekanTombol } =
    usePemutarCerita(refPanggung);

  const kelas = ['cerita', sedangBermain ? 'main' : '', sedangDijeda ? 'jeda' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={kelas}>
      <Panggung refPanggung={refPanggung} label={label} surat={surat} bendera={bendera} />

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
