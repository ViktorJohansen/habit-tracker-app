import { useState } from 'react';
import Icon from './Icon.jsx';
import { achievements } from '../data/mockData.js';

const categoryIcon = {
  Milestone: 'milestone',
  Consistency: 'consistency',
  Social: 'social',
  Hidden: 'hidden',
};

const filters = ['All', 'Milestone', 'Consistency', 'Social', 'Hidden'];

function timeAgo(days) {
  if (days === undefined) return '';
  if (days === 0) return 'today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

export default function AchievementsPanel() {
  const [filter, setFilter] = useState('All');

  const visible = achievements.filter((a) => filter === 'All' || a.category === filter);
  const earnedCount = achievements.filter((a) => a.earned).length;

  return (
    <section aria-labelledby="achievements-heading">
      <p className="section-eyebrow">Badge case · {earnedCount}/{achievements.length} earned</p>
      <h1 className="section-title" id="achievements-heading">
        Achievements
      </h1>

      <div className="achievements-filter" role="tablist" aria-label="Filter achievements by category">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={`filter-chip${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="achievement-grid">
        {visible.map((a) => {
          const isMysteryLocked = a.hidden && !a.earned;
          const pct = Math.min(100, Math.round((a.progress / a.goal) * 100));

          return (
            <div
              key={a.id}
              className={`achievement-card${!a.earned ? ' locked' : ''}${isMysteryLocked ? ' hidden-ach' : ''}`}
            >
              <div className="achievement-top">
                <div
                  className="achievement-badge"
                  style={{
                    background: a.earned ? 'var(--ember-dim)' : 'var(--bg-soft)',
                    color: a.earned ? 'var(--ember)' : 'var(--text-faint)',
                    border: '1px solid var(--border-soft)',
                  }}
                >
                  <Icon name={isMysteryLocked ? 'hidden' : categoryIcon[a.category] || 'milestone'} size={20} />
                </div>
                <span className={`rarity-pill rarity-${a.rarity}`}>{a.rarity}</span>
              </div>

              <p className="achievement-name">{isMysteryLocked ? '???' : a.name}</p>
              <p className="achievement-desc">
                {isMysteryLocked ? 'A hidden achievement — earn it to reveal what it was.' : a.description}
              </p>

              {!isMysteryLocked && (
                <>
                  <div className="achievement-progress-track">
                    <div className="achievement-progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="achievement-progress-label">
                    {a.earned ? (
                      <span className="achievement-earned-tag">Earned {timeAgo(a.earnedDaysAgo)}</span>
                    ) : (
                      `${a.progress}/${a.goal}`
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
