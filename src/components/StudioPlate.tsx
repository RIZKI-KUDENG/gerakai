import type { ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

interface StudioPlateProps {
  id?: string;
  plateNumber: string;
  title: string;
  badge?: string;
  caption?: ReactNode;
  stageVariant?: 'default' | 'mat' | 'spruce';
  showPauseControl?: boolean;
  isPaused?: boolean;
  onTogglePause?: () => void;
  extraControls?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function StudioPlate({
  id,
  plateNumber,
  title,
  badge,
  caption,
  stageVariant = 'default',
  showPauseControl = true,
  isPaused = false,
  onTogglePause,
  extraControls,
  children,
  className,
}: StudioPlateProps) {
  const stageClass =
    stageVariant === 'spruce'
      ? 'plate-stage plate-stage-spruce'
      : stageVariant === 'mat'
        ? 'plate-stage plate-stage-mat'
        : 'plate-stage';

  return (
    <figure id={id} className={`studio-plate ${className ?? ''}`}>
      <div className="plate-header">
        <div className="plate-header-meta">
          <span className="plate-number">{plateNumber}</span>
          <span className="plate-title">{title}</span>
          {badge ? <span className="plate-badge">{badge}</span> : null}
        </div>
        <div className="plate-controls">
          {extraControls}
          {showPauseControl && onTogglePause ? (
            <button
              type="button"
              className="btn btn-sm btn-subtle"
              onClick={onTogglePause}
              aria-label={isPaused ? `Putar ${title}` : `Jeda ${title}`}
            >
              {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              <span>{isPaused ? 'Putar' : 'Jeda'}</span>
            </button>
          ) : null}
        </div>
      </div>
      <div className={stageClass}>{children}</div>
      {caption ? <figcaption className="plate-caption">{caption}</figcaption> : null}
    </figure>
  );
}
