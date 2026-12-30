import { lazy, Suspense, useEffect, useState, type PointerEvent } from 'react';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

const ThreeKinetStage = lazy(() => import('../three/ThreeKinetStage'));

const DEAD_ZONE = 2.3;
const MAX_OFFSET = 8.0;

/**
 * Mathematical dead-zone rule:
 * Within |eyeX| <= 2.3, the glasses stay anchored at center (0.0).
 * Outside ±2.3, glasses track proportionally up to ±8.0.
 */
function computeGlassesCenter(eyeX: number): number {
  const abs = Math.abs(eyeX);
  if (abs <= DEAD_ZONE) return 0;
  const normalized = (abs - DEAD_ZONE) / (MAX_OFFSET - DEAD_ZONE);
  return Math.sign(eyeX) * Math.min(MAX_OFFSET, normalized * MAX_OFFSET);
}

export function TheRigPlate() {
  const [controlMode, setControlMode] = useState<'auto' | 'manual'>('manual');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [paused, setPaused] = useState(false);

  const [eyeX, setEyeX] = useState(4.2);
  const [eyeY, setEyeY] = useState(-1.5);

  const { containerRef, isRunning } = useViewportActive<HTMLDivElement>({
    id: 'pelat-06-rig',
    localPaused: paused || controlMode === 'manual',
  });

  // Auto demo loop at calm ~20fps only when auto mode is active & visible
  useEffect(() => {
    if (controlMode !== 'auto' || !isRunning) return;
    let frame = 0;
    const timer = window.setInterval(() => {
      frame += 1;
      const t = frame * 0.11;
      setEyeX(Number((Math.sin(t) * MAX_OFFSET).toFixed(1)));
      setEyeY(Number((Math.sin(t * 0.65) * 6.5).toFixed(1)));
    }, 50);
    return () => window.clearInterval(timer);
  }, [controlMode, isRunning]);

  const glassesX = Number(computeGlassesCenter(eyeX).toFixed(1));
  const glassesY = Number((eyeY * 0.62).toFixed(1));
  const inDeadZone = Math.abs(eyeX) <= DEAD_ZONE;

  const handlePadPointer = (e: PointerEvent<SVGSVGElement>) => {
    if (e.buttons !== 1 && e.type === 'pointermove') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setControlMode('manual');
    setEyeX(Number(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, nx * 10)).toFixed(1)));
    setEyeY(Number(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, ny * 10)).toFixed(1)));
  };

  // Map [-8, 8] to SVG coordinate guides
  const hDotX = 160 + (glassesX / MAX_OFFSET) * 90;
  const vDotY = 104 + (glassesY / MAX_OFFSET) * 52;

  return (
    <div ref={containerRef} data-paused={!isRunning}>
      <StudioPlate
        plateNumber="PELAT 06"
        title="Contoh: The Rig (Aturan Matematis Mata & Kacamata)"
        badge={inDeadZone ? 'ZONA MATI ±2.3' : 'MELACAK'}
        isPaused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        showPauseControl={controlMode === 'auto'}
        extraControls={
          <div className="segmented" role="group" aria-label="Pilihan tampilan The Rig">
            <button
              type="button"
              className="segmented-btn"
              aria-pressed={viewMode === '2d'}
              onClick={() => setViewMode('2d')}
            >
              2D Skematik
            </button>
            <button
              type="button"
              className="segmented-btn"
              aria-pressed={viewMode === '3d'}
              onClick={() => setViewMode('3d')}
            >
              3D Kedalaman
            </button>
          </div>
        }
        caption="Ketika pandangan mata berada di dalam zona mati ±2.3, kacamata tetap diam di tengah. Di luar batas tersebut, bingkai kacamata ikut bergeser hingga ±8.0 agar kedalaman terasa alami."
      >
        <div className="rig-layout">
          <div>
            {viewMode === '2d' ? (
              <div
                style={{
                  border: '1px solid var(--line-hairline)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-canvas)',
                  padding: '0.5rem',
                }}
              >
                <svg
                  width="100%"
                  viewBox="0 0 340 245"
                  role="img"
                  aria-label="Diagram kalibrasi The Rig menunjukkan sumbu tinggi dan posisi tengah kacamata"
                  style={{ cursor: 'crosshair', touchAction: 'none' }}
                  onPointerDown={handlePadPointer}
                  onPointerMove={handlePadPointer}
                >
                  {/* Blue dashed centerlines */}
                  <line x1="160" y1="22" x2="160" y2="188" stroke="#2663A8" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
                  <line x1="60" y1="104" x2="290" y2="104" stroke="#2663A8" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />

                  {/* Pink/Vermilion dead-zone limit guides */}
                  <rect
                    x={160 - (DEAD_ZONE / MAX_OFFSET) * 90}
                    y="196"
                    width={(DEAD_ZONE / MAX_OFFSET) * 180}
                    height="12"
                    fill="#C43E29"
                    opacity="0.16"
                    rx="3"
                  />

                  {/* Kinet character synced strictly with eye & glasses coordinates */}
                  <g transform="translate(88, 34)">
                    <KinetSvg
                      width={144}
                      height={144}
                      eyeX={eyeX * 0.9}
                      eyeY={eyeY * 0.7}
                      glassesX={glassesX * 0.85}
                      glassesY={glassesY * 0.68}
                      glassesTilt={glassesX * 0.35}
                      mood="neutral"
                    />
                  </g>

                  {/* Vertical Axis: glasses height (left) */}
                  <line x1="34" y1="52" x2="34" y2="156" stroke="#47524E" strokeWidth="1.5" />
                  <line x1="29" y1="52" x2="39" y2="52" stroke="#47524E" strokeWidth="1.5" />
                  <line x1="29" y1="104" x2="39" y2="104" stroke="#2663A8" strokeWidth="1.5" />
                  <line x1="29" y1="156" x2="39" y2="156" stroke="#47524E" strokeWidth="1.5" />
                  <text x="12" y="45" fontSize="8.5" fontFamily="var(--font-mono)" fill="#47524E">
                    naik 8
                  </text>
                  <text x="4" y="107" fontSize="8" fontFamily="var(--font-mono)" fill="#2663A8">
                    sejajar
                  </text>
                  <text x="8" y="168" fontSize="8.5" fontFamily="var(--font-mono)" fill="#47524E">
                    turun 8
                  </text>
                  <line
                    x1="34"
                    y1={vDotY}
                    x2="130"
                    y2={vDotY}
                    stroke="#C98A1A"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <circle cx="34" cy={vDotY} r="5.5" fill="#C98A1A" stroke="#FBF8F2" strokeWidth="1.5" />

                  {/* Horizontal Axis: glasses center (bottom) */}
                  <line x1="70" y1="202" x2="250" y2="202" stroke="#47524E" strokeWidth="1.5" />
                  <line x1="70" y1="196" x2="70" y2="208" stroke="#47524E" strokeWidth="1.5" />
                  <line x1="160" y1="195" x2="160" y2="209" stroke="#2663A8" strokeWidth="1.5" />
                  <line x1="250" y1="196" x2="250" y2="208" stroke="#47524E" strokeWidth="1.5" />
                  <text x="58" y="224" fontSize="8.5" fontFamily="var(--font-mono)" fill="#47524E">
                    −8.0 penuh
                  </text>
                  <text x="132" y="224" fontSize="8.5" fontFamily="var(--font-mono)" fill="#C43E29" fontWeight="600">
                    mati ±2.3
                  </text>
                  <text x="220" y="224" fontSize="8.5" fontFamily="var(--font-mono)" fill="#47524E">
                    penuh +8.0
                  </text>
                  <line
                    x1={hDotX}
                    y1="142"
                    x2={hDotX}
                    y2="202"
                    stroke="#C98A1A"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <circle cx={hDotX} cy="202" r="5.5" fill="#C98A1A" stroke="#FBF8F2" strokeWidth="1.5" />
                  <text x="160" y="240" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="#596560">
                    sentuh / seret diagram untuk mengatur arah pandang
                  </text>
                </svg>
              </div>
            ) : (
              <Suspense
                fallback={
                  <div className="three-viewport">
                    <div className="three-fallback">Memuat tampilan 3D The Rig…</div>
                  </div>
                }
              >
                <ThreeKinetStage
                  mode="rig"
                  active={isRunning || controlMode === 'manual'}
                  eyeX={eyeX}
                  eyeY={eyeY}
                  glassesX={glassesX}
                  glassesY={glassesY}
                />
              </Suspense>
            )}
          </div>

          <div className="rig-controls-panel">
            <div className="rig-mode-bar">
              <div className="segmented" role="group" aria-label="Mode kendali The Rig">
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={controlMode === 'manual'}
                  onClick={() => setControlMode('manual')}
                >
                  Kalibrasi Manual
                </button>
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={controlMode === 'auto'}
                  onClick={() => setControlMode('auto')}
                >
                  Demo Otomatis
                </button>
              </div>
            </div>

            <div className="slider-field">
              <div className="slider-label-row">
                <label htmlFor="rig-eye-x">Arah pandang horizontal (X)</label>
                <span className="slider-value">{eyeX > 0 ? `+${eyeX.toFixed(1)}` : eyeX.toFixed(1)}</span>
              </div>
              <input
                id="rig-eye-x"
                type="range"
                min={-8}
                max={8}
                step={0.1}
                value={eyeX}
                onChange={(e) => {
                  setControlMode('manual');
                  setEyeX(Number(e.target.value));
                }}
              />
            </div>

            <div className="slider-field">
              <div className="slider-label-row">
                <label htmlFor="rig-eye-y">Arah pandang vertikal (Y)</label>
                <span className="slider-value">{eyeY > 0 ? `+${eyeY.toFixed(1)}` : eyeY.toFixed(1)}</span>
              </div>
              <input
                id="rig-eye-y"
                type="range"
                min={-8}
                max={8}
                step={0.1}
                value={eyeY}
                onChange={(e) => {
                  setControlMode('manual');
                  setEyeY(Number(e.target.value));
                }}
              />
            </div>

            <div className="telemetry-grid">
              <div className="telemetry-cell">
                <span className="telemetry-key">glasses center</span>
                <span className="telemetry-val">
                  {glassesX > 0 ? `+${glassesX.toFixed(1)}` : glassesX.toFixed(1)}
                </span>
              </div>
              <div className="telemetry-cell">
                <span className="telemetry-key">glasses height</span>
                <span className="telemetry-val">
                  {glassesY > 0 ? `+${glassesY.toFixed(1)}` : glassesY.toFixed(1)}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.78rem', color: 'var(--ink-subtle)', margin: 0, lineHeight: 1.5 }}>
              Status:{' '}
              <strong style={{ color: inDeadZone ? 'var(--accent-vermilion)' : 'var(--accent-emerald)' }}>
                {inDeadZone
                  ? 'Di dalam zona mati (±2.3) — kacamata terkunci di tengah.'
                  : 'Di luar zona mati — kacamata mengikuti arah mata secara proporsional.'}
              </strong>
            </p>
          </div>
        </div>
      </StudioPlate>
    </div>
  );
}
