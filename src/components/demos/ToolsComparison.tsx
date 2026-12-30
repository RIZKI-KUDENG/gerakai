import { useState, type CSSProperties } from 'react';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

const CONFETTI_PIECES = [
  { x: -42, y: -38, color: '#0F6A5B' },
  { x: -20, y: -50, color: '#C98A1A' },
  { x: 18, y: -48, color: '#C43E29' },
  { x: 40, y: -34, color: '#0F6A5B' },
  { x: -48, y: -8, color: '#C98A1A' },
  { x: 46, y: -6, color: '#C43E29' },
  { x: -30, y: -22, color: '#2663A8' },
  { x: 30, y: -24, color: '#C98A1A' },
];

export function ToolsComparison() {
  const [pausedA, setPausedA] = useState(false);
  const [pausedB, setPausedB] = useState(false);
  const [fixedRig, setFixedRig] = useState(false);

  const a = useViewportActive<HTMLDivElement>({ id: 'pelat-02a', localPaused: pausedA });
  const b = useViewportActive<HTMLDivElement>({ id: 'pelat-02b', localPaused: pausedB });

  return (
    <>
      <div ref={a.containerRef} data-paused={!a.isRunning}>
        <StudioPlate
          plateNumber="PELAT 02A"
          title="Perbandingan Waktu Produksi"
          badge="Kecepatan vs Kontrol"
          isPaused={pausedA}
          onTogglePause={() => setPausedA((p) => !p)}
          caption="Pekerjaan karakter di perangkat khusus memberi kontrol mikro yang melimpah, sedangkan alur agen memprioritaskan iterasi cepat dalam hitungan menit."
        >
          <div className="split-grid">
            <div className="mini-stage">
              <span className="mini-stage-label">~5 jam · Rive &amp; Figma</span>
              <div style={{ position: 'relative', width: 120, height: 120, display: 'grid', placeItems: 'center' }}>
                {CONFETTI_PIECES.map((c, i) => (
                  <span
                    key={i}
                    className="confetti-piece anim-item"
                    aria-hidden="true"
                    style={
                      {
                        '--i': i,
                        '--cx': `${c.x}px`,
                        '--cy': `${c.y}px`,
                        position: 'absolute',
                        width: 8,
                        height: 8,
                        borderRadius: i % 2 === 0 ? '2px' : '99px',
                        background: c.color,
                      } as CSSProperties
                    }
                  />
                ))}
                <KinetSvg width={96} height={96} mood="excited" />
              </div>
              <p className="mini-stage-caption">
                Selebrasi penuh dengan kontrol manual tiap keyframe dan kurva bezier.
              </p>
            </div>

            <div className="mini-stage">
              <span className="mini-stage-label is-emerald">~20 menit · Fable 5.1 &amp; Figma</span>
              <div style={{ position: 'relative', width: 140, height: 120, display: 'grid', placeItems: 'center' }}>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="bubble-swallow anim-item"
                    aria-hidden="true"
                    style={
                      {
                        '--i': i,
                        position: 'absolute',
                        width: 24,
                        height: 14,
                        borderRadius: '99px',
                        background: i === 1 ? '#C98A1A' : '#E1EFEA',
                        border: '1.5px solid #0F6A5B',
                      } as CSSProperties
                    }
                  />
                ))}
                <div className="kinet-bloat anim-item">
                  <KinetSvg width={96} height={96} mood="neutral" />
                </div>
              </div>
              <p className="mini-stage-caption">
                Kinet menelan gelembung pesan, mengembang lalu memantul kembali rapi.
              </p>
            </div>
          </div>
        </StudioPlate>
      </div>

      <div ref={b.containerRef} data-paused={!b.isRunning}>
        <StudioPlate
          plateNumber="PELAT 02B"
          title="Partikel Konfeti vs Koordinasi Relasional"
          badge="Kekuatan & Kelemahan AI"
          isPaused={pausedB}
          onTogglePause={() => setPausedB((p) => !p)}
          extraControls={
            <button
              type="button"
              className="btn btn-sm"
              aria-pressed={fixedRig}
              onClick={() => setFixedRig((v) => !v)}
            >
              {fixedRig ? 'Tampilkan Rig Buruk' : 'Lihat Rig Terkoordinasi'}
            </button>
          }
          caption="Meminta banyak partikel konfeti sangat mudah dalam satu prompt, namun menjaga relasi mata–kepala–kacamata agar bergerak selaras tetap butuh aturan tambahan."
        >
          <div className="split-grid">
            <div className="mini-stage">
              <span className="mini-stage-label is-emerald">Gerak tunggal (mudah diprompt)</span>
              <div style={{ position: 'relative', width: 132, height: 120, display: 'grid', placeItems: 'center' }}>
                {CONFETTI_PIECES.map((c, i) => (
                  <span
                    key={i}
                    className="confetti-piece anim-item"
                    aria-hidden="true"
                    style={
                      {
                        '--i': i,
                        '--cx': `${c.x * 1.15}px`,
                        '--cy': `${c.y * 1.05}px`,
                        position: 'absolute',
                        width: 9,
                        height: 6,
                        borderRadius: '2px',
                        background: c.color,
                      } as CSSProperties
                    }
                  />
                ))}
                <div className="celebration-actor anim-item">
                  <KinetSvg width={92} height={92} mood="excited" />
                </div>
              </div>
              <p className="mini-stage-caption">
                Konfeti dan ledakan partikel bisa dihasilkan dengan satu deskripsi singkat.
              </p>
            </div>

            <div className="mini-stage">
              <span className={`mini-stage-label ${fixedRig ? 'is-emerald' : 'is-vermilion'}`}>
                {fixedRig ? 'Relasi diperbaiki (selaras)' : 'Koordinasi lemah (rig awal)'}
              </span>
              <div style={{ position: 'relative', width: 132, height: 120, display: 'grid', placeItems: 'center' }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 16,
                    right: 14,
                    width: 11,
                    height: 11,
                    borderRadius: '99px',
                    background: '#C43E29',
                  }}
                />
                <KinetSvg
                  width={104}
                  height={104}
                  eyeX={fixedRig ? 4.5 : 5}
                  eyeY={fixedRig ? -3 : -3.5}
                  glassesX={fixedRig ? 2.6 : 0}
                  glassesY={fixedRig ? -1.4 : 0}
                  glassesTilt={fixedRig ? 2.5 : -6}
                  mood="sleep"
                  badRig={!fixedRig}
                />
              </div>
              <p className="mini-stage-caption">
                {fixedRig
                  ? 'Mata, kelopak, dan bingkai kacamata mengikuti titik target dengan bobot proporsional.'
                  : 'Mata mengejar titik target, tetapi kacamata diam miring dan kedipan malah memipih.'}
              </p>
            </div>
          </div>
        </StudioPlate>
      </div>
    </>
  );
}
