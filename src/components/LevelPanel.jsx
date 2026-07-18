import { xpRequiredForLevel } from '../data/mockData.js';

// FR-13/FR-18: exponential XP curve (Level N requires N^2 * 100 XP),
// progress bar showing percentage to next level.
export default function LevelPanel({ user }) {
  const needed = xpRequiredForLevel(user.level + 1) - xpRequiredForLevel(user.level);
  const pct = Math.min(100, Math.round((user.xpCurrent / needed) * 100));

  return (
    <div className="card level-panel">
      <div className="level-panel-top">
        <div className="level-badge-row">
          <div>
            <div className="level-number">{user.level}</div>
            <div className="level-label">Current level</div>
          </div>
        </div>
        <div className="points-available">
          <div className="points-value">{user.pointsAvailable.toLocaleString()}</div>
          <div className="points-caption">Points to spend</div>
        </div>
      </div>

      <div>
        <div className="xp-track">
          <div className="xp-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="xp-caption">
          <span>{user.xpCurrent} / {needed} XP</span>
          <span>{pct}% to level {user.level + 1}</span>
        </div>
      </div>

      <div className="freeze-note">
        ❄ <strong>{user.streakFreezesRemaining}</strong> streak freeze
        {user.streakFreezesRemaining === 1 ? '' : 's'} available this month — spend points for extras.
      </div>
    </div>
  );
}
