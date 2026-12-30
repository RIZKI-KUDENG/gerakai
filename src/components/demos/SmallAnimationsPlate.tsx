import { useState, type CSSProperties } from 'react';
import { Check, Copy } from 'lucide-react';
import { SMALL_ANIM_PROMPTS } from '../../data/tutorialContent';
import { useViewportActive } from '../../hooks/useViewportActive';
import { KinetSvg } from '../KinetSvg';
import { StudioPlate } from '../StudioPlate';

export function SmallAnimationsPlate() {
  const [paused, setPaused] = useState(false);
  const [selectedPromptId, setSelectedPromptId] = useState(SMALL_ANIM_PROMPTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { containerRef, isRunning } = useViewportActive<HTMLDivElement>({
    id: 'pelat-05a',
    localPaused: paused,
  });

  const activePrompt =
    SMALL_ANIM_PROMPTS.find((p) => p.id === selectedPromptId) ?? SMALL_ANIM_PROMPTS[0];

  const handleSelectPrompt = (id: string, text: string) => {
    setSelectedPromptId(id);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text.replace(/^“|”$/g, '')).catch(() => {});
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1400);
    }
  };

  const stageStyle = {
    '--small-dur': activePrompt.duration,
    '--small-dur-slot': activePrompt.slotDuration,
    '--small-ease': activePrompt.easing,
  } as CSSProperties;

  return (
    <div ref={containerRef} data-paused={!isRunning} style={stageStyle}>
      <StudioPlate
        plateNumber="PELAT 05A"
        title="Animasi Kecil & 6 Contoh Prompt Interaktif"
        badge={activePrompt.label}
        isPaused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        caption="Pilih salah satu dari 6 contoh prompt di bawah untuk langsung merasakan perubahan tempo dan kurva gerak pada tiga demonstrasi di atas (teks prompt otomatis tersalin)."
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(12.5rem, 1fr))',
            gap: '0.85rem',
          }}
        >
          <div className="mini-stage" style={{ minBlockSize: '11.5rem' }}>
            <span className="plate-badge">01 · Token Pop Loader</span>
            <div className="token-row" role="img" aria-label="Blok token muncul berurutan">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="token-block anim-item"
                  style={
                    {
                      '--i': i,
                      background: i === 2 ? '#C98A1A' : '#0F6A5B',
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <p className="mini-stage-caption">Pop masuk &amp; keluar berirama</p>
          </div>

          <div className="mini-stage" style={{ minBlockSize: '11.5rem' }}>
            <span className="plate-badge">02 · Slot-Machine Text</span>
            <div className="slot-sentence">
              <span>Minta agen</span>
              <span className="slot-window" aria-label="merancang, menulis, merilis">
                <span className="slot-track anim-item">
                  <span>merancang</span>
                  <span>menulis</span>
                  <span>merilis</span>
                  <span>merancang</span>
                </span>
              </span>
            </div>
            <p className="mini-stage-caption">Satu kata berganti cepat</p>
          </div>

          <div className="mini-stage" style={{ minBlockSize: '11.5rem' }}>
            <span className="plate-badge">03 · Hop &amp; Konfetti</span>
            <div style={{ position: 'relative', width: 100, height: 84, display: 'grid', placeItems: 'center' }}>
              {[
                { x: -30, y: -26, c: '#C98A1A' },
                { x: 30, y: -28, c: '#C43E29' },
                { x: -22, y: -12, c: '#0F6A5B' },
                { x: 24, y: -14, c: '#2663A8' },
              ].map((p, i) => (
                <span
                  key={i}
                  className="confetti-piece anim-item"
                  aria-hidden="true"
                  style={
                    {
                      '--i': i,
                      '--cx': `${p.x}px`,
                      '--cy': `${p.y}px`,
                      position: 'absolute',
                      width: 7,
                      height: 7,
                      borderRadius: '2px',
                      background: p.c,
                    } as CSSProperties
                  }
                />
              ))}
              <div className="hop-actor anim-item">
                <KinetSvg width={68} height={68} mood="excited" />
              </div>
            </div>
            <p className="mini-stage-caption">Squash &amp; partikel ringan</p>
          </div>
        </div>

        <div className="prompt-grid" role="group" aria-label="Daftar contoh prompt animasi kecil">
          {SMALL_ANIM_PROMPTS.map((p) => {
            const isActive = p.id === selectedPromptId;
            return (
              <button
                key={p.id}
                type="button"
                className={`prompt-item ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectPrompt(p.id, p.text)}
                aria-pressed={isActive}
              >
                <div>
                  <span className="prompt-quote">{p.text}</span>
                  <span className="prompt-effect">Pratinjau: {p.label}</span>
                </div>
                <span style={{ color: 'var(--accent-emerald)', flexShrink: 0, paddingTop: '0.15rem' }}>
                  {copiedId === p.id ? (
                    <Check size={14} aria-label="Tersalin" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </StudioPlate>
    </div>
  );
}
