import { memo, useState } from 'react';
import type { ImageResult } from '../../types';
import styles from './ImageCard.module.css';

interface ImageCardProps {
  image: ImageResult;
  index: number;    // used for staggered entrance delay
}

export const ImageCard = memo(function ImageCard({ image, index }: ImageCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const altText = `${image.description} by ${image.photographerName}`;

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 80}ms` }}
      aria-label={`Photo by ${image.photographerName}`}
    >
      {/* ── Broken image fallback ── */}
      {imgError ? (
        <div className={styles.fallback} aria-label="Image unavailable">
          <span className={styles.fallbackIcon} aria-hidden="true">🖼️</span>
          <span className={styles.fallbackText}>Image unavailable</span>
        </div>
      ) : (
        <>
          {/* ── Blur placeholder while image loads ── */}
          {!imgLoaded && <div className={styles.imagePlaceholder} />}

          <img
            src={image.url}
            alt={altText}
            className={`${styles.image} ${imgLoaded ? styles.imageVisible : ''}`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            loading="lazy"
            decoding="async"
          />
        </>
      )}

      {/* ── Hover overlay with photographer credit ── */}
      <div className={styles.overlay} aria-hidden="true">
        <div className={styles.overlayContent}>
          <p className={styles.description}>{image.description}</p>
          <a
            href={image.photographerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.credit}
            aria-label={`Photo by ${image.photographerName} on Unsplash`}
            onClick={(e) => e.stopPropagation()}
          >
            📷 {image.photographerName}
          </a>
        </div>
      </div>

      {/* ── Unsplash required link ── */}
      <a
        href={image.fullUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.unsplashLink}
        aria-label={`View full photo by ${image.photographerName} on Unsplash`}
        tabIndex={0}
      >
        <span className={styles.srOnly}>View on Unsplash</span>
      </a>
    </article>
  );
});
