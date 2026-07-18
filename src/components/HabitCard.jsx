import Icon from './Icon.jsx';
import StreakRing from './StreakRing.jsx';
import { multiplierForStreak } from '../data/mockData.js';

const dayLabels = ['6d ago', '5d ago', '4d ago', '3d ago', '2d ago', 'Yesterday', 'Today'];

export default function HabitCard({ habit, onToggle }) {
  const multiplier = multiplierForStreak(habit.currentStreak);

  return (
    <div className={`habit-card${habit.completedToday ? ' done' : ''}`}>
      <StreakRing days={habit.currentStreak} size={56} />

      <div className="habit-icon">
        <Icon name={habit.icon} size={18} />
      </div>

      <div className="habit-info">
        <p className="habit-name">{habit.name}</p>
        <div className="habit-meta">
          <span>{habit.cadence}</span>
          <span className="best">Best: {habit.longestStreak}d</span>
          {multiplier > 1 && <span>×{multiplier} points</span>}
        </div>
        <div className="habit-history" aria-hidden="true">
          {habit.history.map((hit, i) => (
            <span key={i} className={`habit-history-day${hit ? ' hit' : ''}`} title={dayLabels[i]} />
          ))}
        </div>
      </div>

      <div className="habit-action">
        <button
          type="button"
          className={habit.completedToday ? 'completed' : ''}
          onClick={() => onToggle(habit.id)}
          aria-pressed={habit.completedToday}
        >
          {habit.completedToday ? '✓ Done today' : 'Mark done'}
        </button>
      </div>
    </div>
  );
}
