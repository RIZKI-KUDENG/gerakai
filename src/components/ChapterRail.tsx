import { ArrowUpRight, Leaf } from 'lucide-react';
import {
  AUTHOR_HANDLE,
  AUTHOR_NAME,
  GITHUB_PROFILE_URL,
  TOC_ITEMS,
} from '../data/tutorialContent';
import { useMotion } from '../context/MotionContext';

interface ChapterRailProps {
  activeSectionId: string;
}

export function ChapterRail({ activeSectionId }: ChapterRailProps) {
  const { activeCount, totalCount, globalPaused, reducedMotion, documentHidden } = useMotion();
  const ratio = totalCount > 0 ? Math.min(1, activeCount / totalCount) : 0;
  const pausedGlobally = globalPaused || reducedMotion || documentHidden;

  return (
    <aside className="chapter-rail" aria-label="Navigasi bab dan status gerak">
      <div className="rail-card">
        <p className="rail-card-title">Peta Bab</p>
        <nav aria-label="Navigasi bab di halaman ini">
          <ul className="toc-list">
            {TOC_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`toc-link ${activeSectionId === item.id ? 'is-active' : ''}`}
                >
                  <span className="toc-num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="rail-card">
        <p className="rail-card-title">Monitor Hemat Gerak</p>
        <div className="perf-stat-row">
          <span className="perf-stat-label">Pelat aktif di layar</span>
          <span className="perf-stat-value">
            {activeCount} / {totalCount}
          </span>
        </div>
        <div className="perf-meter" aria-hidden="true">
          <div className="perf-meter-fill" style={{ transform: `scaleX(${ratio})` }} />
        </div>
        <p className="perf-note">
          Demonstrasi di luar layar dan saat tab tidak aktif dijeda otomatis agar perangkat tetap dingin.
        </p>
        <span className={`perf-status-pill ${pausedGlobally ? 'is-paused' : ''}`}>
          <Leaf size={11} aria-hidden="true" style={{ verticalAlign: '-1px', marginRight: '0.25rem' }} />
          {reducedMotion
            ? 'Kurangi Gerak Sistem'
            : globalPaused
              ? 'Semua Dijeda Manual'
              : 'Mode Ringan Aktif'}
        </span>
      </div>

      <div className="rail-card">
        <p className="rail-card-title">Kurasi &amp; Adaptasi</p>
        <p style={{ fontSize: '0.88rem', fontWeight: 700, margin: '0 0 0.15rem', color: 'var(--ink-primary)' }}>
          {AUTHOR_NAME}
        </p>
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="credit-link"
          style={{ fontSize: '0.8rem' }}
        >
          <span>{AUTHOR_HANDLE}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
