import { useEffect, useRef, useState } from 'react';
import { Check, Copy, List, Pause, Play, X } from 'lucide-react';
import { CHAPTER_MARKDOWN, TOC_ITEMS } from '../data/tutorialContent';
import { useMotion } from '../context/MotionContext';
import { KinetSvg } from './KinetSvg';

interface HeaderProps {
  activeSectionId: string;
}

export function Header({ activeSectionId }: HeaderProps) {
  const { globalPaused, setGlobalPaused, reducedMotion } = useMotion();
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  // Fallback scroll progress updater only when CSS scroll-timeline is unsupported
  useEffect(() => {
    if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()')) {
      return;
    }
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      barRef.current?.style.setProperty('--scroll-progress', String(ratio));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const handleCopyChapter = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CHAPTER_MARKDOWN).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#beranda" className="brand-link">
          <KinetSvg width={30} height={30} decorative />
          <span className="brand-wordmark">GerakAI</span>
          <span className="brand-edition">Panduan Animasi AI</span>
        </a>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-sm btn-subtle"
            onClick={handleCopyChapter}
            aria-label="Salin seluruh materi sebagai teks Markdown"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span className="action-label-desktop">{copied ? 'Tersalin' : 'Salin Materi'}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            aria-pressed={globalPaused}
            onClick={() => setGlobalPaused((p) => !p)}
            disabled={reducedMotion}
            title={
              reducedMotion
                ? 'Preferensi kurangi gerak sistem sedang aktif'
                : 'Jeda atau jalankan semua animasi sekaligus'
            }
          >
            {globalPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span className="action-label-desktop">{globalPaused ? 'Lanjutkan Gerak' : 'Jeda Semua'}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm mobile-toc-btn"
            onClick={() => dialogRef.current?.showModal()}
            aria-label="Buka daftar bab"
          >
            <List size={15} aria-hidden="true" />
            <span>Bab</span>
          </button>
        </div>
      </div>

      <span className="visually-hidden" aria-live="polite">
        {copied ? 'Seluruh materi berhasil disalin ke papan klip.' : ''}
      </span>

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={barRef} className="scroll-progress-bar" />
      </div>

      <dialog ref={dialogRef} className="toc-dialog" aria-labelledby="toc-dialog-heading">
        <div className="toc-dialog-header">
          <h2 id="toc-dialog-heading" className="toc-dialog-title">
            Daftar Bab
          </h2>
          <button
            type="button"
            className="btn btn-icon btn-subtle"
            onClick={() => dialogRef.current?.close()}
            aria-label="Tutup daftar bab"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Navigasi bab seluler">
          <ul className="toc-list">
            {TOC_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`toc-link ${activeSectionId === item.id ? 'is-active' : ''}`}
                  onClick={() => dialogRef.current?.close()}
                >
                  <span className="toc-num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
