import type { CSSProperties } from 'react';

export type KinetMood = 'neutral' | 'excited' | 'dizzy' | 'sleep' | 'sneeze';

interface KinetSvgProps {
  className?: string;
  style?: CSSProperties;
  width?: number;
  height?: number;
  eyeX?: number;
  eyeY?: number;
  glassesX?: number;
  glassesY?: number;
  glassesTilt?: number;
  mood?: KinetMood;
  badRig?: boolean;
  label?: string;
  decorative?: boolean;
}

/**
 * Original botanical-emerald rounded prism mascot ("Kinet").
 * Completely distinct from Agenti-quette's orange hexagon.
 */
export function KinetSvg({
  className,
  style,
  width = 112,
  height = 112,
  eyeX = 0,
  eyeY = 0,
  glassesX = 0,
  glassesY = 0,
  glassesTilt = 0,
  mood = 'neutral',
  badRig = false,
  label = 'Karakter Kinet',
  decorative = true,
}: KinetSvgProps) {
  const eyeScaleY = badRig && mood === 'sleep' ? 0.25 : 1;
  const isClosed = mood === 'sleep' && !badRig;

  return (
    <svg
      className={className}
      style={style}
      width={width}
      height={height}
      viewBox="0 0 120 120"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
    >
      {/* Subtle grounded shadow */}
      <ellipse cx="60" cy="108" rx="31" ry="5" fill="#171C1A" opacity="0.12" />

      {/* Top antenna leaf / pin (original silhouette detail) */}
      <line x1="60" y1="18" x2="60" y2="8" stroke="#0F6A5B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="8" r="4.5" fill="#C98A1A" />

      {/* Side lugs */}
      <rect x="14" y="50" width="9" height="22" rx="4.5" fill="#0A5246" />
      <rect x="97" y="50" width="9" height="22" rx="4.5" fill="#0A5246" />

      {/* Botanical emerald rounded prism body */}
      <rect x="20" y="18" width="80" height="82" rx="28" fill="#0F6A5B" />
      <path
        d="M36 22 H84 Q96 22 96 34 V38 Q60 28 24 38 V34 Q24 22 36 22 Z"
        fill="#1D8775"
        opacity="0.45"
      />

      {/* Warm linen face visor plate */}
      <rect x="30" y="37" width="60" height="39" rx="16" fill="#FBF8F2" />

      {/* Subtle terracotta cheek blushes */}
      <ellipse cx="39" cy="66" rx="4.5" ry="2.6" fill="#D95D39" opacity="0.28" />
      <ellipse cx="81" cy="66" rx="4.5" ry="2.6" fill="#D95D39" opacity="0.28" />

      {/* Eyes layer */}
      <g transform={`translate(${eyeX}, ${eyeY})`}>
        {mood === 'dizzy' ? (
          <>
            <g transform="translate(46, 56)" stroke="#171C1A" strokeWidth="2.8" strokeLinecap="round">
              <line x1="-4.5" y1="-4.5" x2="4.5" y2="4.5" />
              <line x1="4.5" y1="-4.5" x2="-4.5" y2="4.5" />
            </g>
            <g transform="translate(74, 56)" stroke="#171C1A" strokeWidth="2.8" strokeLinecap="round">
              <line x1="-4.5" y1="-4.5" x2="4.5" y2="4.5" />
              <line x1="4.5" y1="-4.5" x2="-4.5" y2="4.5" />
            </g>
          </>
        ) : isClosed ? (
          <>
            <path
              d="M40 57 Q46 62 52 57"
              fill="none"
              stroke="#171C1A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M68 57 Q74 62 80 57"
              fill="none"
              stroke="#171C1A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'excited' ? (
          <>
            <path
              d="M40 59 Q46 49 52 59"
              fill="none"
              stroke="#171C1A"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M68 59 Q74 49 80 59"
              fill="none"
              stroke="#171C1A"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <ellipse cx="46" cy="56" rx="4.8" ry={6.4 * eyeScaleY} fill="#171C1A" />
            <ellipse cx="74" cy="56" rx="4.8" ry={6.4 * eyeScaleY} fill="#171C1A" />
            {!badRig && (
              <>
                <circle cx="47.8" cy="53.6" r="1.7" fill="#FBF8F2" />
                <circle cx="75.8" cy="53.6" r="1.7" fill="#FBF8F2" />
              </>
            )}
          </>
        )}
      </g>

      {/* Subtle expressive mouth */}
      {mood === 'excited' ? (
        <path
          d="M53 68 Q60 75 67 68"
          fill="none"
          stroke="#171C1A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ) : mood === 'sneeze' ? (
        <circle cx="60" cy="69" r="3.4" fill="#171C1A" />
      ) : mood === 'dizzy' ? (
        <path
          d="M54 69 Q57 66 60 69 T66 69"
          fill="none"
          stroke="#171C1A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M55 68.5 Q60 71 65 68.5"
          fill="none"
          stroke="#171C1A"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      )}

      {/* Hinged brass twin-lens glasses */}
      <g
        transform={`translate(${glassesX}, ${glassesY}) rotate(${glassesTilt} 60 56)`}
      >
        <rect
          x="31"
          y="42"
          width="26"
          height="24"
          rx="9"
          fill="#C98A1A"
          fillOpacity="0.11"
          stroke="#C98A1A"
          strokeWidth="3.6"
        />
        <rect
          x="63"
          y="42"
          width="26"
          height="24"
          rx="9"
          fill="#C98A1A"
          fillOpacity="0.11"
          stroke="#C98A1A"
          strokeWidth="3.6"
        />
        <path d="M57 53 H63" stroke="#1E2422" strokeWidth="3.6" strokeLinecap="round" />
        <line x1="25" y1="51" x2="31" y2="51" stroke="#1E2422" strokeWidth="3" strokeLinecap="round" />
        <line x1="89" y1="51" x2="95" y2="51" stroke="#1E2422" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Bottom accent bar (editorial dial detail) */}
      <rect x="46" y="85" width="28" height="4.5" rx="2.25" fill="#E1EFEA" opacity="0.7" />
    </svg>
  );
}
