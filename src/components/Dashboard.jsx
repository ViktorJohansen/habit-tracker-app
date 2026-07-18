import { useState } from 'react';
import LevelPanel from './LevelPanel.jsx';
import TodayProgress from './TodayProgress.jsx';
import HabitCard from './HabitCard.jsx';
import { habits as initialHabits, currentUser, multiplierForStreak } from '../data/mockData.js';

const BASE_POINTS = 10; // FR-01

export default function Dashboard() {
  const [habits, setHabits] = useState(initialHabits);
  const [user, setUser] = useState(currentUser);
  const [toast, setToast] = useState(null);

  // Mimics FR-06 (server-authoritative points) with an optimistic client
  // update per the performance guidance in section 4.5 — in a real app this
  // would call POST /api/habits/{id}/complete and reconcile with the response.
  function handleToggle(habitId) {
    setHabits((prev) => {
      const next = prev.map((h) => {
        if (h.id !== habitId) return h;
        const completing = !h.completedToday;
        const newStreak = completing ? h.currentStreak + 1 : Math.max(0, h.currentStreak - 1);
        return {
          ...h,
          completedToday: completing,
          currentStreak: newStreak,
          longestStreak: Math.max(h.longestStreak, newStreak),
          history: [...h.history.slice(1), completing ? 1 : 0],
        };
      });

      const habit = next.find((h) => h.id === habitId);
      const multiplier = multiplierForStreak(habit.currentStreak);
      const delta = habit.completedToday ? Math.round(BASE_POINTS * multiplier) : -Math.round(BASE_POINTS * multiplier);

      setUser((u) => ({
        ...u,
        pointsAvailable: Math.max(0, u.pointsAvailable + delta),
        pointsLifetime: habit.completedToday ? u.pointsLifetime + Math.max(delta, 0) : u.pointsLifetime,
        xpCurrent: Math.max(0, u.xpCurrent + delta),
      }));

      if (habit.completedToday) {
        setToast(`+${Math.round(BASE_POINTS * multiplier)} points · ${habit.name}`);
        window.clearTimeout(handleToggle._t);
        handleToggle._t = window.setTimeout(() => setToast(null), 2200);
      }

      return next;
    });
  }

  return (
    <section aria-labelledby="dashboard-heading">
      <p className="section-eyebrow">Trail log</p>
      <h1 className="section-title" id="dashboard-heading">
        Good to see you, {user.name.split(' ')[0]}.
      </h1>

      <div className="summary-grid">
        <LevelPanel user={user} />
        <TodayProgress habits={habits} />
      </div>

      <p className="section-eyebrow">Your habits</p>
      <div className="habit-list">
        {habits.map((h) => (
          <HabitCard key={h.id} habit={h} onToggle={handleToggle} />
        ))}
      </div>

      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--surface-raised)',
            border: '1px solid var(--ember)',
            color: 'var(--ember)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 12,
            fontWeight: 700,
            padding: '10px 18px',
            borderRadius: 999,
            boxShadow: 'var(--shadow-card)',
            zIndex: 50,
          }}
        >
          {toast}
        </div>
      )}
    </section>
  );
}
