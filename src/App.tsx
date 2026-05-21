import { useEffect, useMemo } from 'react';
import { useMoodImages } from './hooks/useMoodImages';
import { MoodBar } from './components/MoodBar/MoodBar';
import { ImageGrid } from './components/ImageGrid/ImageGrid';
import type { Mood } from './types';
import styles from './App.module.css';

// ─── Per-mood CSS variable values ─────────────────────────────────────────────
const MOOD_THEME: Record<Mood, {
  accent: string;
  glow: string;
  glowWide: string;
  bgTone: string;
}> = {
  calm:   { accent: '#5BA4CF', glow: 'rgba(91,164,207,0.35)',  glowWide: 'rgba(91,164,207,0.12)',  bgTone: '#0D1B2A' },
  loud:   { accent: '#FF3366', glow: 'rgba(255,51,102,0.4)',   glowWide: 'rgba(255,51,102,0.12)',   bgTone: '#1A0A10' },
  warm:   { accent: '#FF9A3C', glow: 'rgba(255,154,60,0.35)',  glowWide: 'rgba(255,154,60,0.12)',   bgTone: '#1A0F00' },
  lonely: { accent: '#8A8FA8', glow: 'rgba(138,143,168,0.25)', glowWide: 'rgba(138,143,168,0.08)',  bgTone: '#0E0E14' },
  bright: { accent: '#F5E642', glow: 'rgba(245,230,66,0.4)',   glowWide: 'rgba(245,230,66,0.12)',   bgTone: '#111108' },
};

// Default theme (before any mood is selected)
const DEFAULT_THEME = {
  accent:   '#6C757D',
  glow:     'rgba(108,117,125,0.2)',
  glowWide: 'transparent',
  bgTone:   '#080C10',
};

function App() {
  const { status, images, activeMood, error, selectMood, retry } = useMoodImages();

  const theme = useMemo(
    () => (activeMood ? MOOD_THEME[activeMood] : DEFAULT_THEME),
    [activeMood]
  );

  const gridProps = useMemo(
    () => ({ status, images, error, onRetry: retry }),
    [status, images, error, retry]
  );

  // ── Dynamically update CSS variables on :root when mood changes ──
  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty('--mood-accent',    theme.accent);
    root.style.setProperty('--mood-glow',      theme.glow);
    root.style.setProperty('--mood-glow-wide', theme.glowWide);
    root.style.setProperty('--mood-bg-tone',   theme.bgTone);
  }, [theme]);

  return (
    <div className={styles.app}>
      {/* ── Background ambient glow (shifts with mood) ── */}
      <div className={styles.ambientBg} aria-hidden="true" />

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.logoGroup}>
          <span className={styles.logoIcon} aria-hidden="true">🌐</span>
          <h1 className={styles.logo}>
            Vibe<span className={styles.logoAccent}>Atlas</span>
          </h1>
        </div>
        <p className={styles.tagline}>
          Find the image that matches how you feel
        </p>
      </header>

      {/* ── Mood selector ── */}
      <main id="main-content">
        <MoodBar
          activeMood={activeMood}
          onSelect={selectMood}
          isLoading={status === 'loading'}
        />

        {/* ── Divider with active mood label ── */}
        {activeMood && (
          <div className={styles.moodDivider} aria-live="polite">
            <span className={styles.dividerLine} aria-hidden="true" />
            <span className={styles.moodLabel}>
              Showing <strong>{activeMood}</strong> vibes
            </span>
            <span className={styles.dividerLine} aria-hidden="true" />
          </div>
        )}

        {/* ── Image grid ── */}
        <ImageGrid {...gridProps} />
      </main>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <p>
          Photos by{' '}
          <a
            href="https://unsplash.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.unsplashCredit}
          >
            Unsplash
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
