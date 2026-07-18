// FR-03: "Perfect Day" bonus for completing every habit scheduled today.
// This card gives that goal a visible home on the dashboard.
export default function TodayProgress({ habits }) {
  const total = habits.length;
  const done = habits.filter((h) => h.completedToday).length;
  const pct = total === 0 ? 0 : done / total;
  const size = 84;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct);
  const isPerfect = done === total;

  return (
    <div className="card today-card">
      <div className="today-ring-wrap">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${done} of ${total} habits done today`}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg-soft)" strokeWidth={stroke} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={isPerfect ? 'var(--moss)' : 'var(--ember)'}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
          <text
            x="50%"
            y="52%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="18"
            fontWeight="700"
            fill={isPerfect ? 'var(--moss)' : 'var(--text)'}
          >
            {done}/{total}
          </text>
        </svg>
      </div>
      <div className="today-copy">
        <h3 className="today-title">{isPerfect ? 'Perfect day, logged.' : "Today's waypoints"}</h3>
        <p className="today-sub">
          {isPerfect
            ? 'Every habit checked in — +25 bonus points added.'
            : `${total - done} habit${total - done === 1 ? '' : 's'} left for the +25 point perfect-day bonus.`}
        </p>
      </div>
    </div>
  );
}
