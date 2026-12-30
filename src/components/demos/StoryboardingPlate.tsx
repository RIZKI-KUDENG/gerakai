import { useState } from 'react';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg, type KinetMood } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

const BEATS: Array<{ id: number; tag: string; title: string; mood: KinetMood; note: string }> = [
  {
    id: 0,
    tag: 'BABAK 1',
    title: 'Antusias!',
    mood: 'excited',
    note: 'Tarik napas kecil & bahu mengencang — membangun ekspektasi sebelum lompatan.',
  },
  {
    id: 1,
    tag: 'BABAK 2',
    title: 'Selebrasi (Berputar)',
    mood: 'excited',
    note: 'Melompat dengan 1–3 putaran penuh dan letupan konfeti sebagai puncak emosi.',
  },
  {
    id: 2,
    tag: 'BABAK 3',
    title: 'Pusing Setelah Berputar',
    mood: 'dizzy',
    note: 'Mereda pelan sambil bergoyang kecil di bawah halo pusing agar alur terasa tuntas.',
  },
];

export function StoryboardingPlate() {
  const [activeBeat, setActiveBeat] = useState(0);
  const [paused, setPaused] = useState(false);

  const { containerRef, isRunning } = useViewportActive<HTMLDivElement>({
    id: 'pelat-04-story',
    localPaused: paused,
  });

  const beat = BEATS[activeBeat];

  return (
    <div ref={containerRef} data-paused={!isRunning}>
      <StudioPlate
        plateNumber="PELAT 04"
        title="Storyboard Cerita → Hasil Animasi"
        badge="3 Babak Emosi"
        isPaused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        caption="Langkah 1 memetakan alur emosi di Figma menjadi beberapa babak. Langkah 2 menerjemahkan rangka cerita tersebut ke dalam satu urutan gerak utuh."
      >
        <div className="split-grid" style={{ alignItems: 'stretch' }}>
          <div>
            <div className="plate-badge" style={{ marginBottom: '0.55rem', display: 'block', fontWeight: 600 }}>
              LANGKAH 1 · Storyboard di Figma (klik babak)
            </div>
            <div className="storyboard-strip">
              {BEATS.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  className={`storyboard-frame ${activeBeat === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveBeat(idx)}
                  aria-pressed={activeBeat === idx}
                >
                  <span className="frame-tag">{b.tag}</span>
                  <KinetSvg width={64} height={64} mood={b.mood} />
                  <span className="frame-label">{b.title}</span>
                </button>
              ))}
            </div>
            <p
              style={{
                marginTop: '0.7rem',
                fontSize: '0.84rem',
                color: 'var(--ink-muted)',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--line-hairline)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.6rem 0.75rem',
              }}
              aria-live="polite"
            >
              <strong>{beat.tag} — {beat.title}:</strong> {beat.note}
            </p>
          </div>

          <div className="mini-stage" style={{ justifyContent: 'center' }}>
            <span className="plate-badge" style={{ fontWeight: 600 }}>
              LANGKAH 2 · Hasil Animasi Terpadu
            </span>
            <div style={{ position: 'relative', width: 140, height: 140, display: 'grid', placeItems: 'center' }}>
              {beat.mood === 'dizzy' ? (
                <svg
                  width="64"
                  height="20"
                  viewBox="0 0 64 20"
                  className="dizzy-halo anim-item"
                  aria-hidden="true"
                  style={{ position: 'absolute', top: 6 }}
                >
                  <ellipse cx="32" cy="10" rx="22" ry="6" fill="none" stroke="#C98A1A" strokeWidth="2.5" strokeDasharray="8 5" />
                </svg>
              ) : null}
              <div className="celebration-actor anim-item">
                <KinetSvg width={104} height={104} mood={beat.mood} />
              </div>
            </div>
            <p className="mini-stage-caption">
              Menyelaraskan emosi tiap babak menjaga animasi tetap beralasan dan mudah dicerna.
            </p>
          </div>
        </div>
      </StudioPlate>
    </div>
  );
}
