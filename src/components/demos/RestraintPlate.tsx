import { useState, type CSSProperties } from 'react';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

export function RestraintPlate() {
  const [noisy, setNoisy] = useState(false);
  const [paused, setPaused] = useState(false);
  const { containerRef, isRunning } = useViewportActive<HTMLDivElement>({
    id: 'pelat-07-restraint',
    localPaused: paused,
  });

  return (
    <div ref={containerRef} data-paused={!isRunning}>
      <StudioPlate
        plateNumber="PELAT 07"
        title="Bandingkan: Kebisingan Visual vs Gerak Bermakna"
        badge={noisy ? 'Terlalu Bising' : 'Terkendali'}
        isPaused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        extraControls={
          <div className="segmented" role="group" aria-label="Pilih contoh pengendalian gerak">
            <button
              type="button"
              className="segmented-btn"
              aria-pressed={!noisy}
              onClick={() => setNoisy(false)}
            >
              Terkendali
            </button>
            <button
              type="button"
              className="segmented-btn"
              aria-pressed={noisy}
              onClick={() => setNoisy(true)}
            >
              Terlalu Bising
            </button>
          </div>
        }
        caption={
          noisy
            ? 'Semua elemen berputar dan memantul bersamaan — mata pengguna bingung menentukan fokus utama.'
            : 'Satu gerak fokus yang tenang sudah cukup mengarahkan perhatian tepat ke pesan yang ingin disampaikan.'
        }
      >
        <div
          className="mini-stage"
          style={{
            minBlockSize: '12.5rem',
            position: 'relative',
            overflow: 'hidden',
            justifyContent: 'center',
          }}
        >
          {noisy ? (
            <>
              {[
                { top: '14%', left: '12%', text: '★', color: '#C43E29', nx: 14 },
                { top: '18%', right: '14%', text: '✦', color: '#C98A1A', nx: -16 },
                { bottom: '18%', left: '16%', text: 'BARU!', color: '#0F6A5B', nx: 12 },
                { bottom: '16%', right: '12%', text: '✨', color: '#2663A8', nx: -12 },
              ].map((b, i) => (
                <span
                  key={b.text}
                  aria-hidden="true"
                  className={i % 2 === 0 ? 'noise-chaos anim-item' : 'noise-jitter anim-item'}
                  style={
                    {
                      '--i': i,
                      '--nx': `${b.nx}px`,
                      position: 'absolute',
                      top: b.top,
                      left: b.left,
                      right: b.right,
                      bottom: b.bottom,
                      color: b.color,
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.92rem',
                    } as CSSProperties
                  }
                >
                  {b.text}
                </span>
              ))}
              <div className="noise-jitter anim-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                <div className="noise-chaos anim-item">
                  <KinetSvg width={84} height={84} mood="dizzy" />
                </div>
                <strong style={{ fontSize: '0.92rem', color: 'var(--accent-vermilion)' }}>
                  Terlalu banyak elemen berebut perhatian
                </strong>
              </div>
            </>
          ) : (
            <div
              className="calm-focus-card anim-item"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.9rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-plate)',
                border: '1.5px solid var(--accent-emerald)',
                boxShadow: 'var(--shadow-lift)',
              }}
            >
              <KinetSvg width={68} height={68} mood="neutral" />
              <div>
                <div style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
                  Pesan Utama Tersampaikan
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', margin: '0.2rem 0 0' }}>
                  Hanya satu aksen gerak halus untuk memandu fokus pembaca.
                </p>
              </div>
            </div>
          )}
        </div>
      </StudioPlate>
    </div>
  );
}
