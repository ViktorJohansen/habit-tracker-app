import { multiplierForStreak, streakMilestones } from '../data/mockData.js';

// Signature visual for the app: a streak is drawn like a cut tree trunk —
// each ring is a milestone the habit has grown through (7/14/30/60/90 days,
// per FR-02/FR-12). More rings = more growth. This replaces a literal fire
// icon with something that scales legibly and reads as "growth", which fits
// the habit-building metaphor better than a flame that just gets bigger.
export default function StreakRing({ days, size = 64 }) {
  const center = size / 2;
  const maxRadius = size / 2 - 4;
  const ringsHit = streakMilestones.filter((m) => days >= m.days).length;
  const totalRings = streakMilestones.length; // 5
  const ringGap = maxRadius / (totalRings + 1);

  const rings = [];
  for (let i = 1; i <= totalRings; i++) {
    const r = ringGap * i + 6;
    const active = i <= ringsHit;
    rings.push(
      <circle
        key={i}
        cx={center}
        cy={center}
        r={r}
        fill="none"
        stroke={active ? 'var(--ember)' : 'var(--border-soft)'}
        strokeWidth={active ? 1.6 : 1}
        opacity={active ? 0.35 + (i / totalRings) * 0.5 : 0.6}
      />
    );
  }

  const multiplier = multiplierForStreak(days);

  return (
    <div
      className="streak-ring-wrap"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${days} day streak, currently earning ${multiplier}x points`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        {rings}
        <circle cx={center} cy={center} r={ringGap * 0.9} fill="var(--bg-soft)" stroke="var(--ember)" strokeWidth="1.4" />
      </svg>
      <div className="streak-ring-count" style={{ fontSize: size > 56 ? 16 : 12 }}>
        {days}
        <small>day{days === 1 ? '' : 's'}</small>
      </div>
    </div>
  );
}
