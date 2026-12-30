import { useState, type CSSProperties } from 'react';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

const TILES = [
  { label: 'LNR', x: 36, y: 26, rx: 24, ry: 12, color: '#2663A8' },
  { label: 'FIG', x: 244, y: 26, rx: -24, ry: 12, color: '#C43E29' },
  { label: 'SLK', x: 36, y: 144, rx: 24, ry: -12, color: '#C98A1A' },
  { label: 'GTH', x: 244, y: 144, rx: -24, ry: -12, color: '#0F6A5B' },
];

export function MultiComponentPlate() {
  const [paused, setPaused] = useState(false);
  const { containerRef, isRunning } = useViewportActive<HTMLDivElement>({
    id: 'pelat-05b',
    localPaused: paused,
  });

  return (
    <div ref={containerRef} data-paused={!isRunning}>
      <StudioPlate
        plateNumber="PELAT 05B"
        title="Animasi Multi-Komponen: Koneksi Terkoordinasi"
        badge="Storyboard → Orkestrasi"
        isPaused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        caption="Langkah 1 memuat sketsa storyboard Figma beserta catatan revisi. Langkah 2 memperlihatkan kartu aplikasi, benang putus-putus, dan cincin pulsa bergerak serempak menuju Kinet."
      >
        <div className="split-grid">
          <div>
            <div className="plate-badge" style={{ marginBottom: '0.55rem', display: 'block', fontWeight: 600 }}>
              LANGKAH 1 · Storyboard &amp; Catatan Figma
            </div>
            <div className="storyboard-strip">
              <div className="storyboard-frame">
                <span className="frame-tag">FRAME A</span>
                <KinetSvg width={50} height={50} />
                <span className="frame-label">Kinet sendiri</span>
              </div>
              <div className="storyboard-frame">
                <span className="frame-tag">FRAME B</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    padding: '0.25rem 0.45rem',
                    borderRadius: '0.3rem',
                    background: 'var(--accent-vermilion-soft)',
                    color: 'var(--accent-vermilion)',
                    border: '1px solid var(--accent-vermilion)',
                  }}
                >
                  “ganti logo Linear”
                </span>
                <span className="frame-label">Kartu aplikasi muncul</span>
              </div>
              <div className="storyboard-frame">
                <span className="frame-tag">FRAME C</span>
                <KinetSvg width={50} height={50} eyeX={4} eyeY={-2} />
                <span className="frame-label">Benang + arah pandang</span>
              </div>
            </div>
          </div>

          <div className="mini-stage" style={{ justifyContent: 'center' }}>
            <span className="plate-badge" style={{ fontWeight: 600 }}>
              LANGKAH 2 · Hasil Orkestrasi
            </span>
            <svg width="280" height="170" viewBox="0 0 280 170" role="img" aria-label="Animasi multi-komponen kartu aplikasi terhubung ke Kinet">
              {/* Dashed connecting threads */}
              {TILES.map((t) => (
                <line
                  key={`line-${t.label}`}
                  x1="140"
                  y1="85"
                  x2={t.x}
                  y2={t.y}
                  stroke="#0F6A5B"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  opacity="0.55"
                />
              ))}

              {/* Central pulse ring */}
              <circle
                cx="140"
                cy="85"
                r="42"
                fill="none"
                stroke="#C98A1A"
                strokeWidth="2.2"
                className="mcp-pulse-ring anim-item"
              />

              {/* Reeling app tiles */}
              {TILES.map((t, i) => (
                <g
                  key={t.label}
                  className="mcp-tile anim-item"
                  style={{ '--i': i, '--rx': `${t.rx}px`, '--ry': `${t.ry}px` } as CSSProperties}
                >
                  <rect
                    x={t.x - 22}
                    y={t.y - 16}
                    width="44"
                    height="32"
                    rx="8"
                    fill="#FBF9F4"
                    stroke={t.color}
                    strokeWidth="2"
                  />
                  <text
                    x={t.x}
                    y={t.y + 4}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    fill={t.color}
                  >
                    {t.label}
                  </text>
                </g>
              ))}

              {/* Center Mascot */}
              <g transform="translate(105, 50)">
                <KinetSvg width={70} height={70} eyeX={3} eyeY={-1} mood="excited" />
              </g>
            </svg>
          </div>
        </div>
      </StudioPlate>
    </div>
  );
}
