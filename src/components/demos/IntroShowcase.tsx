import { lazy, Suspense, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react';
import { SHOWCASE_ITEMS } from '../../data/tutorialContent';
import { useViewportActive } from '../../hooks/useViewportActive';
import { StudioPlate } from '../StudioPlate';

const ThreePresenceGlobe = lazy(() => import('../three/ThreePresenceGlobe'));

export function IntroShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [localPaused, setLocalPaused] = useState(false);
  const [traceDark, setTraceDark] = useState(false);
  const [traceStep, setTraceStep] = useState(0);
  const stripRef = useRef<HTMLDivElement | null>(null);

  const { containerRef, isRunning } = useViewportActive<HTMLDivElement>({
    id: 'pelat-01-intro',
    localPaused,
  });

  const current = SHOWCASE_ITEMS[selectedIndex];

  const selectIndex = (next: number) => {
    const wrapped = (next + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length;
    setSelectedIndex(wrapped);
    const chip = stripRef.current?.children[wrapped] as HTMLElement | undefined;
    chip?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const handleLanyardMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    e.currentTarget.style.setProperty('--tilt-y', `${(nx * 16).toFixed(1)}deg`);
    e.currentTarget.style.setProperty('--tilt-x', `${(-ny * 12).toFixed(1)}deg`);
  };

  const handleLanyardLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
  };

  const traceSteps = [
    {
      label: 'Memulai sesi agen',
      detail: 'Konteks dasar dimuat: instruksi sistem, struktur proyek, dan tujuan tugas.',
    },
    {
      label: 'Menarik dari konteks…',
      detail: 'Membaca catatan rapat kemarin, daftar tugas aktif, dan preferensi ringkasan tim.',
    },
    {
      label: 'Menyusun ringkasan standup',
      detail: 'Siap dikirim: 3 pencapaian, 1 hambatan, dan prioritas sprint hari ini.',
    },
  ];

  const renderStage = () => {
    switch (current.kind) {
      case 'jams':
        return (
          <div style={{ textAlign: 'center', width: '100%', maxWidth: '24rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '0.45rem',
                height: '4.75rem',
                marginBottom: '1rem',
              }}
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="jams-bar anim-item"
                  style={
                    {
                      '--i': i,
                      width: '0.85rem',
                      height: i % 2 === 0 ? '4rem' : '2.7rem',
                      borderRadius: '0.35rem',
                      background: i === 3 ? '#C98A1A' : '#0F6A5B',
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.55rem',
                fontWeight: 700,
                color: 'var(--ink-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              Ando Jams
            </div>
            <p className="mini-stage-caption" style={{ marginTop: '0.25rem' }}>
              Tempo peluncuran berirama &amp; fokus visual tunggal
            </p>
          </div>
        );

      case 'orb':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
            <svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Bola prediksi berirama">
              {[0, 1, 2].map((i) => (
                <circle
                  key={i}
                  cx="80"
                  cy="80"
                  r={30 + i * 19}
                  fill="none"
                  stroke={i === 1 ? '#C98A1A' : '#0F6A5B'}
                  strokeWidth={i === 0 ? 3 : 2}
                  className="orb-ring anim-item"
                  style={{ '--i': i } as CSSProperties}
                />
              ))}
              <circle cx="80" cy="80" r="19" fill="#0F6A5B" />
              <circle cx="74" cy="74" r="5" fill="#E1EFEA" opacity="0.65" />
            </svg>
            <span className="plate-badge">Prediksi · Fable</span>
          </div>
        );

      case 'lanyard':
        return (
          <div
            className="lanyard-scene"
            onPointerMove={handleLanyardMove}
            onPointerLeave={handleLanyardLeave}
          >
            <div className="lanyard-strap" aria-hidden="true" />
            <div className="lanyard-clip" aria-hidden="true" />
            <div className="lanyard-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                }}
              >
                <span className="plate-number">PASS · 01</span>
                <span className="plate-badge">ANDO</span>
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 700 }}>
                Selamat Datang
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.35rem' }}>
                Geser kursor di sekitar kartu untuk menguji sudut kemiringan perspektif.
              </p>
            </div>
          </div>
        );

      case 'feedback':
        return (
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '25rem',
              minHeight: '11.5rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--line-strong)',
              background: 'var(--bg-plate)',
              padding: '0.9rem',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-subtle)' }}>
              Prototipe RevisionDojo
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.65rem' }}>
              <div style={{ height: '3.2rem', background: 'var(--bg-mat)', borderRadius: '0.35rem' }} />
              <div style={{ height: '3.2rem', background: 'var(--bg-mat)', borderRadius: '0.35rem' }} />
              <div style={{ gridColumn: '1 / -1', height: '2.2rem', background: 'var(--bg-mat)', borderRadius: '0.35rem' }} />
            </div>
            {[
              { top: '20%', left: '8%', text: 'Navigasi jelas!', bg: '#f9e8e5', color: '#8f291a', rot: '-4deg' },
              { top: '38%', right: '6%', text: 'Tambah ringkasan', bg: '#e1efea', color: '#0a5246', rot: '3deg' },
              { bottom: '12%', left: '24%', text: 'Font nyaman dibaca', bg: '#f6ebd2', color: '#7a4908', rot: '-2deg' },
            ].map((note, i) => (
              <div
                key={note.text}
                className="sticky-pop anim-item"
                style={
                  {
                    '--i': i,
                    position: 'absolute',
                    top: note.top,
                    left: note.left,
                    right: note.right,
                    bottom: note.bottom,
                    rotate: note.rot,
                    background: note.bg,
                    color: note.color,
                    border: '1px solid rgb(23 28 26 / 0.14)',
                    borderRadius: '0.3rem',
                    padding: '0.35rem 0.6rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    boxShadow: '0 4px 10px -4px rgb(23 28 26 / 0.16)',
                  } as CSSProperties
                }
              >
                {note.text}
              </div>
            ))}
          </div>
        );

      case 'bloat':
        return (
          <div style={{ width: '100%', maxWidth: '25rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
              <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Relevan (disimpan)</span>
              <span style={{ color: 'var(--accent-vermilion)', fontWeight: 600 }}>Bloat (ditepikan)</span>
            </div>
            {[
              { label: 'Tujuan soal & rubrik penilaian', keep: true },
              { label: 'Catatan paragraf dekoratif berulang', keep: false },
              { label: 'Contoh jawaban inti yang teruji', keep: true },
              { label: 'Tautan arsip lama yang tidak terkait', keep: false },
              { label: 'Banner promosi pengalih fokus', keep: false },
            ].map((item, i) => (
              <div
                key={item.label}
                className={item.keep ? 'bloat-keep anim-item' : 'bloat-drop anim-item'}
                style={
                  {
                    '--i': i,
                    padding: '0.45rem 0.7rem',
                    borderRadius: '0.35rem',
                    fontSize: '0.82rem',
                    border: item.keep ? '1px solid #0F6A5B' : '1px dashed #b8afa0',
                    background: item.keep ? '#E1EFEA' : '#FBF9F4',
                    color: item.keep ? '#0A5246' : '#596560',
                    fontWeight: item.keep ? 600 : 400,
                  } as CSSProperties
                }
              >
                {item.label}
              </div>
            ))}
          </div>
        );

      case 'trace':
        return (
          <div className={`trace-card ${traceDark ? 'is-dark' : ''}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600 }}>
                Jejak Konteks Agen
              </span>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setTraceDark((d) => !d)}
              >
                {traceDark ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
                <span>{traceDark ? 'Mode terang' : 'Mode gelap'}</span>
              </button>
            </div>
            <div className="trace-step-list">
              {traceSteps.map((st, idx) => (
                <button
                  key={st.label}
                  type="button"
                  className={`trace-step-btn ${traceStep === idx ? 'is-current' : ''}`}
                  onClick={() => setTraceStep(idx)}
                  aria-expanded={traceStep === idx}
                >
                  <span>
                    <strong className="mono" style={{ marginRight: '0.4rem' }}>
                      0{idx + 1}
                    </strong>
                    {st.label}
                  </span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    style={{
                      transform: traceStep === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 150ms ease-out',
                    }}
                  />
                </button>
              ))}
            </div>
            <div className="trace-detail" aria-live="polite">
              {traceSteps[traceStep].detail}
            </div>
          </div>
        );

      case 'workspace': {
        const nodes = [
          { x: 140, y: 28, dx: 0, dy: -16, label: 'R' },
          { x: 190, y: 46, dx: 18, dy: -12, label: 'D' },
          { x: 210, y: 90, dx: 22, dy: 0, label: 'A' },
          { x: 190, y: 134, dx: 18, dy: 12, label: 'K' },
          { x: 140, y: 152, dx: 0, dy: 16, label: 'S' },
          { x: 90, y: 134, dx: -18, dy: 12, label: 'N' },
          { x: 70, y: 90, dx: -22, dy: 0, label: 'T' },
          { x: 90, y: 46, dx: -18, dy: -12, label: 'M' },
        ];
        return (
          <div style={{ textAlign: 'center' }}>
            <svg width="280" height="180" viewBox="0 0 280 180" role="img" aria-label="Diagram workspace satu loop terpecah">
              <circle cx="140" cy="90" r="62" fill="none" stroke="#0F6A5B" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.5" />
              <g className="workspace-orbit-group anim-item">
                {nodes.map((n, i) => (
                  <g
                    key={n.label}
                    className="ws-node anim-item"
                    style={{ '--i': i, '--dx': `${n.dx}px`, '--dy': `${n.dy}px` } as CSSProperties}
                  >
                    <circle cx={n.x} cy={n.y} r="14" fill={i % 2 === 0 ? '#0F6A5B' : '#C98A1A'} />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fill="#FBF8F2"
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                      fontWeight="600"
                    >
                      {n.label}
                    </text>
                  </g>
                ))}
              </g>
              <text x="140" y="94" textAnchor="middle" fontSize="11" fill="#171C1A" fontWeight="600">
                1 Loop
              </text>
            </svg>
            <p className="mini-stage-caption">
              Terhubung dalam satu loop → terpisah ke silo → menyatu kembali
            </p>
          </div>
        );
      }

      case 'presence':
        return (
          <Suspense
            fallback={
              <div className="three-viewport three-viewport-dark" style={{ maxWidth: '28rem' }}>
                <div className="three-fallback" style={{ color: 'var(--ink-on-dark-muted)' }}>
                  Memuat bola dunia Presence 3D…
                </div>
              </div>
            }
          >
            <ThreePresenceGlobe active={isRunning} />
          </Suspense>
        );
    }
  };

  return (
    <div ref={containerRef} data-paused={!isRunning}>
      <StudioPlate
        plateNumber="PELAT 01"
        title="Etalase 8 Karya Animasi"
        badge={`${selectedIndex + 1} / ${SHOWCASE_ITEMS.length}`}
        isPaused={localPaused}
        onTogglePause={() => setLocalPaused((p) => !p)}
        showPauseControl={current.kind !== 'lanyard' && current.kind !== 'trace'}
        caption={
          <>
            <strong>{current.title}</strong> · Dibangun dengan {current.model}. {current.description}
          </>
        }
      >
        <div
          ref={stripRef}
          className="snap-strip"
          role="tablist"
          aria-label="Pilih contoh karya animasi"
        >
          {SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedIndex === idx}
              className="snap-chip"
              onClick={() => setSelectedIndex(idx)}
            >
              <span className="snap-chip-meta">
                0{idx + 1} · {item.model}
              </span>
              <span className="snap-chip-title">{item.title}</span>
            </button>
          ))}
        </div>

        <div
          className={`showcase-stage ${current.kind === 'presence' ? 'is-dark' : ''}`}
          role="tabpanel"
          aria-label={current.title}
        >
          {renderStage()}
        </div>

        <div className="showcase-nav-bar">
          <div className="showcase-meta-text">
            <strong>{current.subtitle}</strong>
          </div>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => selectIndex(selectedIndex - 1)}
              aria-label="Karya sebelumnya"
            >
              <ChevronLeft size={14} aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => selectIndex(selectedIndex + 1)}
              aria-label="Karya berikutnya"
            >
              <span>Berikutnya</span>
              <ChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </StudioPlate>
    </div>
  );
}
