import { currentUser } from '../data/mockData.js';

const tabs = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'leaderboard', label: 'Leaderboard' },
];

export default function Header({ active, onChange }) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark">Waypoint</span>
        <span className="brand-tagline">// habit tracking, gamified</span>
      </div>

      <nav className="nav-tabs" aria-label="Primary">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`nav-tab${active === tab.id ? ' active' : ''}`}
            aria-current={active === tab.id ? 'page' : undefined}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="user-chip">
        <span className="user-chip-level">Lv {currentUser.level}</span>
      </div>
    </header>
  );
}
