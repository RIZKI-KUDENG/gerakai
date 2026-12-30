import { useEffect, useRef, useState } from 'react';
import { daftarBab } from '../bab/daftar';
import { LogoGitHub } from './KreditPembuat';
import './navigasi.css';

export function Navigasi({ slug }: { slug?: string }) {
  const [buka, setBuka] = useState(false);
  const tombol = useRef<HTMLButtonElement>(null);
  const daftar = useRef<HTMLDivElement>(null);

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
    return () => {
      document.removeEventListener('click', tutupDiLuar);
      document.removeEventListener('focusin', tutupDiLuar);
      document.removeEventListener('keydown', tutupDenganEscape);
    };
  }, [buka]);

  return (
    <nav className="navigasi" aria-label="Utama">
      <a href="/">GerakAI</a>
      <button
        ref={tombol}
        aria-expanded={buka}
        aria-controls="menu-bab"
        onClick={() => setBuka(!buka)}
      >
        Bab
      </button>
      <div id="menu-bab" ref={daftar} hidden={!buka}>
        {daftarBab.map((bab) => (
          <a
            key={bab.slug}
            href={`/bab/${bab.slug}/`}
            aria-current={slug === bab.slug ? 'page' : undefined}
          >
            {bab.nomor}. {bab.judul}
          </a>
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
    </nav>
  );
}
