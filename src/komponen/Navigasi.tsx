import { useEffect, useRef, useState } from 'react';
import { kelompokkanBab } from '../bab/daftar';
import { LogoGitHub } from './KreditPembuat';
import './navigasi.css';

export function Navigasi({ slug }: { slug?: string }) {
  const [buka, setBuka] = useState(false);
  const tombol = useRef<HTMLButtonElement>(null);
  const daftar = useRef<HTMLDivElement>(null);
  const kelompok = kelompokkanBab();

  useEffect(() => {
    if (!buka) return;
    function tutupDiLuar(e: Event) {
      const target = e.target as Node;
      if (!tombol.current?.contains(target) && !daftar.current?.contains(target)) setBuka(false);
    }
    function tutupDenganEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setBuka(false);
        tombol.current?.focus();
      }
    }
    document.addEventListener('click', tutupDiLuar);
    document.addEventListener('focusin', tutupDiLuar);
    document.addEventListener('keydown', tutupDenganEscape);
    daftar.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
    return () => {
      document.removeEventListener('click', tutupDiLuar);
      document.removeEventListener('focusin', tutupDiLuar);
      document.removeEventListener('keydown', tutupDenganEscape);
    };
  }, [buka]);

  return (
    <nav className="navigasi" aria-label="Utama">
      <div className="navigasi-isi">
        <a href="/">GerakAI</a>
        <button
          ref={tombol}
          aria-expanded={buka}
          aria-controls="menu-bab"
          onClick={() => setBuka(!buka)}
        >
          Bab
        </button>
        <div id="menu-bab" className="menu-bab" ref={daftar} hidden={!buka}>
          {kelompok.map((jenjang) => (
            <div
              key={jenjang.kode}
              className="menu-kelompok"
              role="group"
              aria-labelledby={`menu-jenjang-${jenjang.kode}`}
            >
              <p id={`menu-jenjang-${jenjang.kode}`} className="menu-jenjang">
                {jenjang.nama}
              </p>
              {jenjang.bab.map((bab) => (
                <a
                  key={bab.slug}
                  href={`/bab/${bab.slug}/`}
                  aria-current={slug === bab.slug ? 'page' : undefined}
                >
                  {bab.nomor}. {bab.judul}
                </a>
              ))}
            </div>
          ))}
        </div>
        <a
          href="https://github.com/RIZKI-KUDENG/gerakai"
          target="_blank"
          rel="noopener"
          aria-label="Repositori GerakAI di GitHub (buka di tab baru)"
        >
          <LogoGitHub />
        </a>
      </div>
    </nav>
  );
}
