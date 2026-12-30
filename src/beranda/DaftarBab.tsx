import type { CSSProperties } from 'react';
import { DAFTAR_BAB } from './dataBab';

export function DaftarBab() {
  return (
    <ol className="bab">
      {DAFTAR_BAB.map((bab) => (
        <li key={bab.id} style={{ '--w': bab.warna } as CSSProperties}>
          <svg viewBox="0 0 96 96" aria-hidden="true">
            {bab.ikon.map((jalur, indeks) => (
              <path key={indeks} className={jalur.className} d={jalur.d} />
            ))}
          </svg>
          <div>
            <h3>{bab.judul}</h3>
            <p>{bab.deskripsi}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
