import { memo } from 'react';
import type { Mood } from '../../types';
import { MOODS } from '../../types';
import styles from './MoodBar.module.css';

// Emoji accent per mood for personality
const MOOD_EMOJI: Record<Mood, string> = {
  calm:   '🌊',
  loud:   '⚡',
  warm:   '🔥',
  lonely: '🌫️',
  bright: '☀️',
};

interface MoodBarProps {
  activeMood:  Mood | null;
  onSelect:    (mood: Mood) => void;
  isLoading:   boolean;
}

export const MoodBar = memo(function MoodBar({ activeMood, onSelect, isLoading }: MoodBarProps) {
  return (
    <nav className={styles.moodBar} aria-label="Mood selector">
      <p className={styles.label}>How are you feeling?</p>
      <div className={styles.buttonRow} role="group" aria-label="Select a mood">
        {MOODS.map((mood) => {
          const isActive = mood === activeMood;
          return (
            <button
              key={mood}
              id={`mood-btn-${mood}`}
              className={`${styles.moodButton} ${isActive ? styles.active : ''}`}
              onClick={() => onSelect(mood)}
              aria-pressed={isActive}
              aria-label={`Show ${mood} images`}
              // Disable during loading to prevent spam
              disabled={isLoading}
              data-mood={mood}
            >
              <span className={styles.emoji} aria-hidden="true">
                {MOOD_EMOJI[mood]}
              </span>
              <span className={styles.moodName}>{mood}</span>
              {isActive && (
                <span className={styles.activeDot} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
});
