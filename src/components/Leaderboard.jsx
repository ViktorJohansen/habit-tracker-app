import { useState } from 'react';
import { leaderboard } from '../data/mockData.js';

// US-12/FR-28: weekly and all-time friend leaderboard, opt-in only.
export default function Leaderboard() {
  const [range, setRange] = useState('weekly');
  const sorted = [...leaderboard].sort((a, b) => a.rank - b.rank);

  return (
    <section aria-labelledby="leaderboard-heading">
      <p className="section-eyebrow">Friends only · opt-in</p>
      <h1 className="section-title" id="leaderboard-heading">
        Leaderboard
      </h1>

      <div className="achievements-filter" role="tablist" aria-label="Leaderboard range">
        <button
          type="button"
          role="tab"
          aria-selected={range === 'weekly'}
          className={`filter-chip${range === 'weekly' ? ' active' : ''}`}
          onClick={() => setRange('weekly')}
        >
          This week
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={range === 'alltime'}
          className={`filter-chip${range === 'alltime' ? ' active' : ''}`}
          onClick={() => setRange('alltime')}
        >
          All-time
        </button>
      </div>

      <div className="leaderboard-list" role="list">
        {sorted.map((p) => (
          <div key={p.rank} className={`leaderboard-row${p.you ? ' you' : ''}`} role="listitem">
            <div className={`rank-number${p.rank <= 3 ? ' top' : ''}`} aria-label={`Rank ${p.rank}`}>
              {p.rank}
            </div>
            <div className="leaderboard-name-block">
              <div className="leaderboard-name">
                {p.name}
                {p.you && <span className="you-pill">You</span>}
              </div>
              <div className="leaderboard-handle">{p.handle}</div>
            </div>
            <div className="leaderboard-points">
              <div className="leaderboard-points-value">
                {(range === 'weekly' ? p.points : p.points * 8).toLocaleString()} pts
              </div>
              <div className="leaderboard-level">Level {p.level}</div>
            </div>
          </div>
        ))}
      </div>
      <p className="leaderboard-note">Only friends who've opted in appear here — per FR-31, privacy stays your call.</p>
    </section>
  );
}
