import { useRef } from 'react';
import { DaftarBab } from './DaftarBab';
import { Panggung } from './Panggung';
import { usePemutarCerita } from './usePemutarCerita';

export function Beranda() {
  const panggungRef = useRef<SVGSVGElement | null>(null);
  const { sedangBermain, sedangDijeda, labelTombol, sembunyikanTombol, tekanTombol } =
    usePemutarCerita(panggungRef);

  const kelasCerita = [
    'cerita',
    sedangBermain ? 'main' : '',
    sedangDijeda ? 'jeda' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <main>
      <p className="nama">GerakAI</p>
      <h1>
        <span>Kerja bareng AI,</span> <span>kamu yang pegang benangnya</span>
      </h1>
      <p className="pengantar">
        Panduan berbahasa Indonesia untuk mulai bekerja dengan AI, dari nol dan tanpa istilah yang
        bikin pusing.
      </p>

      <figure className={kelasCerita}>
        <Panggung refPanggung={panggungRef} />

        <figcaption>
          <ol className="langkah">
            <li className="l-1">
              <b>Suruh</b> Tulis HALO, ya.
            </li>
            <li className="l-2">
              <b>AI mengerjakan</b> Kamu ngopi dulu.
            </li>
            <li className="l-3">
              <b>Periksa</b> Eh, kok jadi HAOL?
            </li>
            <li className="l-4">
              <b>Perbaiki</b> Tukar L dan O.
            </li>
          </ol>
          <button
            className="putar"
            type="button"
            hidden={sembunyikanTombol}
            onClick={tekanTombol}
          >
            {labelTombol}
          </button>
        </figcaption>
      </figure>

      <h2>Tujuh bab, dibaca berurutan</h2>
      <DaftarBab />
      <p className="kabar">Isi tiap bab masih disiapkan.</p>
    </main>
  );
}
