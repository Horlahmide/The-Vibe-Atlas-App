import styles from './ErrorState.module.css';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className={styles.container} role="alert" aria-live="assertive">
      <div className={styles.iconWrapper} aria-hidden="true">
        <span className={styles.icon}>⚠️</span>
        <div className={styles.iconGlow} />
      </div>

      <div className={styles.textGroup}>
        <h2 className={styles.title}>Something went wrong</h2>
        <p className={styles.message}>{message}</p>
      </div>

      <button
        id="retry-button"
        className={styles.retryButton}
        onClick={onRetry}
        aria-label="Retry fetching images"
      >
        <span className={styles.retryIcon} aria-hidden="true">↺</span>
        Try Again
      </button>
    </div>
  );
}
