import type { CSSProperties } from 'react';
import { daftarBab } from '../bab/daftar';
import { IKON_BAB } from './dataBab';

export function DaftarBab() {
  return (
    <ol className="bab">
      {daftarBab.map((bab) => {
        const ikon = IKON_BAB[bab.slug] ?? [];
        return (
          <li key={bab.slug} id={bab.slug} style={{ '--w': bab.warna } as CSSProperties}>
            <a className="bab-tautan" href={`/bab/${bab.slug}/`}>
              <svg viewBox="0 0 96 96" aria-hidden="true">
                {ikon.map((jalur, indeks) => (
                  <path key={indeks} className={jalur.className} d={jalur.d} />
                ))}
              </svg>
              <div>
                <h3>{bab.judul}</h3>
                <p>{bab.ringkas}</p>
              </div>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
