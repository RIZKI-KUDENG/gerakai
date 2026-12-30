import type { CSSProperties } from 'react';
import { kelompokkanBab } from '../bab/daftar';
import { IKON_BAB } from './dataBab';

export function DaftarBab() {
  const kelompok = kelompokkanBab();
  return (
    <>
      {kelompok.map((jenjang) => (
        <section key={jenjang.kode} className="jenjang" aria-labelledby={`jenjang-${jenjang.kode}`}>
          <h3 id={`jenjang-${jenjang.kode}`} className="jenjang-judul">
            {jenjang.nama}
          </h3>
          <ol className="bab">
            {jenjang.bab.map((bab) => {
              const ikon = IKON_BAB[bab.slug] ?? [];
              return (
                <li key={bab.slug} id={bab.slug} style={{ '--w': bab.warna } as CSSProperties}>
                  <a className="bab-tautan" href={`/bab/${bab.slug}/`}>
                    <svg className="bab-ikon" viewBox="0 0 96 96" aria-hidden="true">
                      {ikon.map((jalur, indeks) => (
                        <path key={indeks} className={jalur.className} d={jalur.d} />
                      ))}
                    </svg>
                    <div>
                      <h4>{bab.judul}</h4>
                      <p>{bab.ringkas}</p>
                    </div>
                    <svg className="bab-panah" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M6 3l5 5-5 5" />
                    </svg>
                  </a>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}
