import { useEffect, useState, type CSSProperties } from 'react';
import { Eye, EyeOff, Pause, Play } from 'lucide-react';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

const STEPS = [
  { id: 0, short: 'Langkah 1', title: 'Storyboard di Figma' },
  { id: 1, short: 'Langkah 2', title: 'Prompt ke Fable' },
  { id: 2, short: 'Langkah 3', title: 'Percobaan Pertama' },
  { id: 3, short: 'Langkah 4', title: 'Catatan Evaluasi' },
  { id: 4, short: 'Langkah 5', title: 'Anotasi Merah' },
  { id: 5, short: 'Langkah 6', title: 'Hasil Akhir' },
];

export function CalibrationWorkflowPlate() {
  const [step, setStep] = useState(0);
  const [showRedNotes, setShowRedNotes] = useState(true);
  const [pausedC, setPausedC] = useState(false);

  // Pelat 05D Keyframe Editor simulation state
  const [scrubSec, setScrubSec] = useState(14);
  const [playingEditor, setPlayingEditor] = useState(false);
  const [bezierTension, setBezierTension] = useState(64);

  const c = useViewportActive<HTMLDivElement>({ id: 'pelat-05c', localPaused: pausedC });
  const d = useViewportActive<HTMLDivElement>({ id: 'pelat-05d', localPaused: !playingEditor });

  // Only tick when user actively presses Play on Pelat 05D and plate is visible
  useEffect(() => {
    if (!playingEditor || !d.isRunning) return;
    const timer = window.setInterval(() => {
      setScrubSec((prev) => (prev >= 38 ? 0 : prev + 1));
    }, 350);
    return () => window.clearInterval(timer);
  }, [playingEditor, d.isRunning]);

  const formatTime = (s: number) => `0:${String(s).padStart(2, '0')}`;
  const editorProgress = scrubSec / 38;
  const ctrlOffset = Math.round((bezierTension / 100) * 32);
  const actorY = Math.round(Math.sin(editorProgress * Math.PI * 2) * 14);
  const actorTilt = Math.round(Math.cos(editorProgress * Math.PI * 2) * (bezierTension / 10));

  const renderStepPanel = () => {
    switch (step) {
      case 0:
        return (
          <div className="storyboard-strip">
            <div className="storyboard-frame is-active">
              <span className="frame-tag">01 · ENERGI NOL</span>
              <KinetSvg width={66} height={66} mood="sleep" />
              <span className="frame-label">Tertidur di cincin kosong</span>
            </div>
            <div className="storyboard-frame">
              <span className="frame-tag">02 · MENGISI 2s</span>
              <KinetSvg width={66} height={66} mood="excited" eyeY={-2} />
              <span className="frame-label">Cincin terisi &amp; mata berbinar</span>
            </div>
            <div className="storyboard-frame">
              <span className="frame-tag">03 · BEKERJA</span>
              <KinetSvg width={66} height={66} eyeX={3.5} />
              <span className="frame-label">Membuka &amp; menuntaskan kartu</span>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="chat-transcript">
            <div className="chat-bubble chat-bubble-user">
              <span className="chat-role">Pengguna</span>
              “Bisakah kamu membuat animasi token dari storyboard ini?
              {' '}
              <code>figma.com/design/uZyfRDjsy/Portfolio-v5?node-id=412-1214</code>.
              Konfirmasi rencananya dulu. Awalnya energinya nol, cincin terisi selama 2 detik lalu ia mendongak bersemangat. Setelah itu ia mulai bekerja: papan tugas masuk berurutan, ia memindai, membuka, lalu menutup sebagiannya.”
            </div>
            <div className="chat-bubble chat-bubble-agent">
              <span className="chat-role">Fable 5.1</span>
              “Siap: dimulai dari kondisi lemas, mengisi daya selama 2 detik, lalu mengerjakan papan tugas. Saya bangun sebagai satu loop.”
            </div>
          </div>
        );

      case 2:
        return (
          <div className="mini-stage" style={{ minBlockSize: '13.5rem' }}>
            <span className="mini-stage-label is-vermilion">
              Percobaan 1 — arah pengisian &amp; kedip belum tepat
            </span>
            <svg width="210" height="145" viewBox="0 0 210 145" role="img" aria-label="Animasi percobaan pertama dengan arah pengisian terbalik">
              <circle cx="105" cy="72" r="54" fill="none" stroke="#d6cfc2" strokeWidth="6" />
              <circle
                cx="105"
                cy="72"
                r="54"
                fill="none"
                stroke="#C43E29"
                strokeWidth="6"
                strokeDasharray="190 160"
                className="energy-arc-wrong anim-item"
              />
              <circle cx="105" cy="18" r="9" fill="#C98A1A" />
              <text x="105" y="22" textAnchor="middle" fontSize="10" fill="#171C1A" fontWeight="700">⚡</text>
              <g transform="translate(65, 34)">
                <KinetSvg width={80} height={80} mood="sleep" badRig />
              </g>
            </svg>
            <p className="mini-stage-caption">
              Energi mengisi dari sisi yang salah (bukan dari petir) dan ekspresi terasa datar.
            </p>
          </div>
        );

      case 3:
        return (
          <blockquote className="critique-quote">
            <p>
              “Saya perhatikan energinya terisi dari arah yang salah (seharusnya mengalir dari ikon petir). Selain itu, kedipan matanya terasa agak janggal, dan karakternya belum benar-benar terasa hidup.”
            </p>
            <p>
              “Rasanya, kalau saya jadi agen itu, saya pasti ikut bersemangat saat energi mulai terisi di sekeliling saya!”
            </p>
          </blockquote>
        );

      case 4:
        return (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="plate-badge">Kanvas Anotasi Figma (kontras tinggi)</span>
              <button
                type="button"
                className="btn btn-sm"
                aria-pressed={showRedNotes}
                onClick={() => setShowRedNotes((v) => !v)}
              >
                {showRedNotes ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                <span>{showRedNotes ? 'Sembunyikan Anotasi Merah' : 'Tampilkan Anotasi Merah'}</span>
              </button>
            </div>
            <div className="mini-stage" style={{ minBlockSize: '14rem', position: 'relative' }}>
              <svg width="320" height="175" viewBox="0 0 320 175" role="img" aria-label="Anotasi panah merah di atas frame Figma">
                <circle cx="160" cy="92" r="56" fill="none" stroke="#d6cfc2" strokeWidth="5" />
                <circle cx="160" cy="36" r="10" fill="#C98A1A" />
                <text x="160" y="40" textAnchor="middle" fontSize="11" fill="#171C1A" fontWeight="700">⚡</text>
                <g transform="translate(118, 52)">
                  <KinetSvg width={84} height={84} mood="excited" eyeY={-2} />
                </g>

                {showRedNotes ? (
                  <g fill="none" stroke="#C43E29" strokeWidth="2.4" strokeLinecap="round">
                    {/* Arrow 1: from lightning bolt */}
                    <path d="M98 30 Q124 26 146 34" />
                    <path d="M139 27 L147 34 L138 39" />
                    <text x="16" y="34" fill="#C43E29" stroke="none" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                      mulai dari ⚡
                    </text>

                    {/* Arrow 2: blink & alive */}
                    <path d="M236 74 Q218 76 196 86" />
                    <path d="M204 79 L195 87 L207 88" />
                    <text x="239" y="72" fill="#C43E29" stroke="none" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                      kedip alami
                    </text>
                    <text x="239" y="86" fill="#C43E29" stroke="none" fontSize="10" fontFamily="var(--font-mono)">
                      + antusias!
                    </text>

                    {/* Arrow 3: smooth fill direction */}
                    <path d="M96 142 Q118 148 138 142" />
                    <path d="M131 136 L139 142 L131 148" />
                    <text x="14" y="146" fill="#C43E29" stroke="none" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
                      searah jarum
                    </text>
                  </g>
                ) : null}
              </svg>
            </div>
          </div>
        );

      case 5:
      default:
        return (
          <div className="mini-stage" style={{ minBlockSize: '14rem' }}>
            <span className="mini-stage-label is-emerald">
              Hasil akhir — bersemangat &amp; memproses papan tugas
            </span>
            <svg width="290" height="150" viewBox="0 0 290 150" role="img" aria-label="Animasi akhir pengisian energi token dan pengerjaan tugas">
              <circle cx="105" cy="76" r="52" fill="none" stroke="#d6cfc2" strokeWidth="6" />
              <circle
                cx="105"
                cy="76"
                r="52"
                fill="none"
                stroke="#0F6A5B"
                strokeWidth="6"
                strokeDasharray="280 80"
                className="energy-arc-right anim-item"
              />
              <circle cx="105" cy="24" r="10" fill="#C98A1A" />
              <text x="105" y="28" textAnchor="middle" fontSize="11" fill="#171C1A" fontWeight="700">⚡</text>
              <g transform="translate(65, 38)">
                <KinetSvg width={80} height={80} mood="excited" eyeX={4} eyeY={-1} glassesX={2} />
              </g>
              {['Tugas A', 'Tugas B', 'Tugas C'].map((label, i) => (
                <g
                  key={label}
                  className="task-chip anim-item"
                  style={{ '--i': i } as CSSProperties}
                >
                  <rect
                    x="184"
                    y={32 + i * 32}
                    width="88"
                    height="24"
                    rx="6"
                    fill="#E1EFEA"
                    stroke="#0F6A5B"
                    strokeWidth="1.5"
                  />
                  <text
                    x="228"
                    y={48 + i * 32}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    fontWeight="600"
                    fill="#0A5246"
                  >
                    {label} ✓
                  </text>
                </g>
              ))}
            </svg>
            <p className="mini-stage-caption">
              Energi mengisi dari petir, mata tampak bersemangat, lalu menuntaskan kartu tugas satu per satu.
            </p>
          </div>
        );
    }
  };

  return (
    <>
      <div ref={c.containerRef} data-paused={!c.isRunning}>
        <StudioPlate
          plateNumber="PELAT 05C"
          title="Alur Kalibrasi 6 Langkah"
          badge={`${step + 1} / ${STEPS.length}`}
          isPaused={pausedC}
          onTogglePause={() => setPausedC((p) => !p)}
          showPauseControl={step === 2 || step === 5}
          caption="Siklus nyata menyelaraskan niat bersama AI: storyboard → prompt → hasil awal → evaluasi jujur → anotasi kontras tinggi → hasil akhir."
        >
          <div className="tablist-row" role="tablist" aria-label="Tahapan kalibrasi animasi">
            {STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={step === s.id}
                onClick={() => setStep(s.id)}
              >
                {s.short}
              </button>
            ))}
          </div>

          <div className="tab-panel-body" role="tabpanel" aria-label={STEPS[step].title}>
            <div style={{ marginBottom: '0.75rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
              {STEPS[step].short}: {STEPS[step].title}
            </div>
            {renderStepPanel()}
          </div>
        </StudioPlate>
      </div>

      <div ref={d.containerRef} data-paused={!d.isRunning}>
        <StudioPlate
          plateNumber="PELAT 05D"
          title="Simulasi Edit Keyframe & Pen Tool SVG"
          badge={`${formatTime(scrubSec)} / 0:38`}
          showPauseControl={false}
          extraControls={
            <button
              type="button"
              className="btn btn-sm btn-subtle"
              onClick={() => setPlayingEditor((p) => !p)}
            >
              {playingEditor ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              <span>{playingEditor ? 'Jeda' : 'Putar'}</span>
            </button>
          }
          caption="Saat arahan panah mulai sulit dijelaskan, ambil keyframe sebagai SVG lewat Figma MCP lalu ubah langsung titik jangkar dan kurva bezier-nya."
        >
          <div className="rig-layout">
            <div className="mini-stage" style={{ minBlockSize: '13.5rem', justifyContent: 'center' }}>
              <svg width="320" height="165" viewBox="0 0 320 165" role="img" aria-label="Editor lintasan bezier keyframe">
                {/* Timeline guide */}
                <line x1="28" y1="128" x2="292" y2="128" stroke="#d6cfc2" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Editable cubic bezier curve */}
                <path
                  d={`M 36 118 C ${36 + ctrlOffset * 2} ${118 - bezierTension}, ${284 - ctrlOffset * 2} ${34 + bezierTension / 2}, 284 44`}
                  fill="none"
                  stroke="#0F6A5B"
                  strokeWidth="3"
                />
                {/* Bezier handle lines */}
                <line
                  x1="36"
                  y1="118"
                  x2={36 + ctrlOffset * 2}
                  y2={118 - bezierTension}
                  stroke="#C43E29"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                />
                <circle cx={36 + ctrlOffset * 2} cy={118 - bezierTension} r="5.5" fill="#C43E29" />
                <circle cx="36" cy="118" r="5" fill="#171C1A" />
                <circle cx="284" cy="44" r="5" fill="#171C1A" />

                {/* Moving Kinet preview tied to scrubber */}
                <g transform={`translate(${125 + (editorProgress - 0.5) * 80}, ${42 + actorY}) rotate(${actorTilt} 35 35)`}>
                  <KinetSvg width={70} height={70} mood="neutral" />
                </g>
              </svg>
            </div>

            <div className="rig-controls-panel">
              <div className="slider-field">
                <div className="slider-label-row">
                  <label htmlFor="keyframe-scrubber">Timeline keyframe</label>
                  <span className="slider-value">{formatTime(scrubSec)} / 0:38</span>
                </div>
                <input
                  id="keyframe-scrubber"
                  type="range"
                  min={0}
                  max={38}
                  step={1}
                  value={scrubSec}
                  onChange={(e) => setScrubSec(Number(e.target.value))}
                />
              </div>

              <div className="slider-field">
                <div className="slider-label-row">
                  <label htmlFor="bezier-tension">Tarik handle bezier (Pen Tool)</label>
                  <span className="slider-value">{bezierTension}%</span>
                </div>
                <input
                  id="bezier-tension"
                  type="range"
                  min={15}
                  max={95}
                  step={1}
                  value={bezierTension}
                  onChange={(e) => setBezierTension(Number(e.target.value))}
                />
              </div>

              <p style={{ fontSize: '0.78rem', color: 'var(--ink-subtle)', margin: 0 }}>
                Menggeser slider timeline hanya merender ulang posisi saat interaksi berlangsung — sangat ringan di perangkat.
              </p>
            </div>
          </div>
        </StudioPlate>
      </div>
    </>
  );
}
