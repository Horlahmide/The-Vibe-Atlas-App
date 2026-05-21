import { memo } from 'react';
import type { FetchStatus, ImageResult } from '../../types';
import { ImageCard } from '../ImageCard/ImageCard';
import { SkeletonCard } from '../SkeletonCard/SkeletonCard';
import { ErrorState } from '../ErrorState/ErrorState';
import styles from './ImageGrid.module.css';

const CARD_COUNT = 6;

interface ImageGridProps {
  status:  FetchStatus;
  images:  ImageResult[];
  error:   string | null;
  onRetry: () => void;
}

export const ImageGrid = memo(function ImageGrid({ status, images, error, onRetry }: ImageGridProps) {
  return (
    <section
      className={styles.gridSection}
      aria-label="Mood images"
      aria-live="polite"
      aria-busy={status === 'loading'}
    >
      {/* ── Idle (no mood selected yet) ── */}
      {status === 'idle' && (
        <div className={styles.idleState} aria-label="Pick a mood to begin">
          <span className={styles.idleIcon} aria-hidden="true">🎨</span>
          <p className={styles.idleText}>Pick a mood above to discover your vibe</p>
        </div>
      )}

      {/* ── Loading: 5 skeleton shimmer cards ── */}
      {status === 'loading' && (
        <div className={styles.grid}>
          <div className={styles.srOnly} role="status" aria-live="polite">
            Loading {CARD_COUNT} images...
          </div>
          {Array.from({ length: CARD_COUNT }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* ── Error state ── */}
      {status === 'error' && (
        <div className={styles.grid}>
          <ErrorState message={error ?? 'Something went wrong.'} onRetry={onRetry} />
        </div>
      )}

      {/* ── Success: 5 image cards ── */}
      {status === 'success' && images.length > 0 && (
        <div className={styles.grid}>
          <div className={styles.srOnly} role="status" aria-live="polite">
            Loaded {images.length} images.
          </div>
          {images.map((image, index) => (
            <ImageCard key={image.id} image={image} index={index} />
          ))}
        </div>
      )}

      {/* ── Success but zero results (future-proofing) ── */}
      {status === 'success' && images.length === 0 && (
        <div className={styles.idleState}>
          <span className={styles.idleIcon} aria-hidden="true">🔍</span>
          <p className={styles.idleText}>No images found for this mood. Try another.</p>
        </div>
      )}
    </section>
  );
});
