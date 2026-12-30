import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CHARACTER_BEATS, MOODBOARD_ITEMS } from '../../data/tutorialContent';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

export function IdeationPlates() {
  const [moodPaused, setMoodPaused] = useState(false);
  const [beatsPaused, setBeatsPaused] = useState(false);
  const [selectedBeatId, setSelectedBeatId] = useState<string>('b8');

  const mood = useViewportActive<HTMLDivElement>({ id: 'pelat-03a', localPaused: moodPaused });
  const beats = useViewportActive<HTMLDivElement>({ id: 'pelat-03b', localPaused: beatsPaused });

  const selectedBeat = CHARACTER_BEATS.find((item) => item.id === selectedBeatId) ?? CHARACTER_BEATS[7];

  const renderMoodVisual = (theme: 'duo' | 'brilliant' | 'family' | 'kurz') => {
    switch (theme) {
      case 'duo':
        return (
          <div className="mood-preview-box" style={{ background: '#E1EFEA' }}>
            <div
              className="mood-duo-bounce anim-item"
              style={{
                width: 46,
                height: 46,
                borderRadius: '14px',
                background: '#0F6A5B',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span style={{ color: '#FBF8F2', fontWeight: 700, fontSize: '0.85rem' }}>!</span>
            </div>
          </div>
        );
      case 'brilliant':
        return (
          <div className="mood-preview-box" style={{ background: '#EFE9DC' }}>
            <svg width="96" height="80" viewBox="0 0 96 80" aria-hidden="true">
              <circle cx="48" cy="40" r="26" fill="none" stroke="#171C1A" strokeWidth="1.8" strokeDasharray="4 4" />
              <g className="mood-brilliant-orbit anim-item">
                <circle cx="48" cy="14" r="6" fill="#C98A1A" />
                <circle cx="48" cy="66" r="4.5" fill="#0F6A5B" />
              </g>
              <circle cx="48" cy="40" r="8" fill="#171C1A" />
            </svg>
          </div>
        );
      case 'family':
        return (
          <div className="mood-preview-box" style={{ background: '#F6F2EA' }}>
            <div
              className="mood-family-card anim-item"
              style={{
                width: '7rem',
                padding: '0.55rem 0.7rem',
                borderRadius: '0.5rem',
                background: '#FBF9F4',
                border: '1.5px solid #0F6A5B',
                fontSize: '0.72rem',
                fontWeight: 600,
                textAlign: 'center',
                boxShadow: '0 6px 14px -8px rgb(23 28 26 / 0.25)',
              }}
            >
              Taktil &amp; Halus
            </div>
          </div>
        );
      case 'kurz':
        return (
          <div className="mood-preview-box" style={{ background: '#18221F' }}>
            <svg width="110" height="80" viewBox="0 0 110 80" aria-hidden="true">
              <circle cx="24" cy="20" r="1.6" fill="#FBF8F2" opacity="0.7" />
              <circle cx="88" cy="18" r="2" fill="#E8A838" opacity="0.85" />
              <circle cx="94" cy="58" r="1.4" fill="#FBF8F2" opacity="0.6" />
              <g className="mood-kurz-planet anim-item">
                <circle cx="55" cy="42" r="21" fill="#0F6A5B" />
                <path d="M36 42 Q55 32 74 42" fill="none" stroke="#E8A838" strokeWidth="3.5" />
                <circle cx="48" cy="36" r="5" fill="#7DE0CC" opacity="0.55" />
              </g>
            </svg>
          </div>
        );
    }
  };

  return (
    <>
      <div ref={mood.containerRef} data-paused={!mood.isRunning}>
        <StudioPlate
          plateNumber="PELAT 03A"
          title="Papan Suasana (Moodboard) Referensi"
          badge="4 Sumber Inspirasi"
          isPaused={moodPaused}
          onTogglePause={() => setMoodPaused((p) => !p)}
          caption="Beberapa karakter gerak yang kerap saya jadikan rujukan ketika mengkalibrasi ide dan nuansa animasi."
        >
          <div className="mood-grid">
            {MOODBOARD_ITEMS.map((item) => (
              <div key={item.id} className="mood-tile">
                {renderMoodVisual(item.theme)}
                <div className="mood-head">
                  <span className="mood-name">{item.name}</span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-subtle"
                    style={{ minBlockSize: '1.65rem', padding: '0.15rem 0.45rem' }}
                  >
                    <span>Kunjungi</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
                <span className="plate-badge" style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                  {item.trait}
                </span>
                <p className="mood-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </StudioPlate>
      </div>

      <div ref={beats.containerRef} data-paused={!beats.isRunning}>
        <StudioPlate
          plateNumber="PELAT 03B"
          title="Grid 8 Eksplorasi Lo-Fi"
          badge="Klik kartu untuk sorotan"
          isPaused={beatsPaused}
          onTogglePause={() => setBeatsPaused((p) => !p)}
          caption="Delapan variasi gerak acak untuk memancing ide. Sebagian besar terasa belum punya cerita, namun nomor 08 punya potensi untuk dikembangkan."
        >
          <div className="beats-grid">
            {CHARACTER_BEATS.map((beat) => (
              <button
                key={beat.id}
                type="button"
                className={`beat-tile ${beat.picked ? 'is-picked' : ''} ${
                  selectedBeatId === beat.id ? 'is-selected' : ''
                }`}
                onClick={() => setSelectedBeatId(beat.id)}
                aria-pressed={selectedBeatId === beat.id}
              >
                <span className="beat-index">{beat.num}</span>
                <div
                  className={`${beat.animClass} anim-item`}
                  style={{ height: 68, display: 'grid', placeItems: 'center' }}
                >
                  <KinetSvg
                    width={62}
                    height={62}
                    mood={beat.id === 'b2' ? 'dizzy' : beat.id === 'b6' ? 'sneeze' : 'neutral'}
                  />
                </div>
                <span className="beat-name">{beat.name}</span>
              </button>
            ))}
          </div>

          <div className="beat-callout-note" aria-live="polite">
            <div>
              <span className="beat-callout-tag">
                {selectedBeat.picked ? '★ “Yang ini lumayan keren!” · ' : ''}
                SOROTAN {selectedBeat.num} — {selectedBeat.name.toUpperCase()}
              </span>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.84rem' }}>{selectedBeat.desc}</p>
            </div>
          </div>
        </StudioPlate>
      </div>
    </>
  );
}
