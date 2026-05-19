import styles from './SkeletonCard.module.css';

export function SkeletonCard() {
  return (
    <div
      className={styles.skeleton}
      role="img"
      aria-label="Loading image..."
      aria-busy="true"
    >
      <div className={styles.shimmer} />
      <div className={styles.info}>
        <div className={styles.skeletonLine} style={{ width: '60%' }} />
        <div className={styles.skeletonLine} style={{ width: '40%' }} />
      </div>
    </div>
  );
}
