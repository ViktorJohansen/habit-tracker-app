import { useState } from 'react';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import AchievementsPanel from './components/AchievementsPanel.jsx';
import Leaderboard from './components/Leaderboard.jsx';

// Single-page app shell — a tiny bit of local view state stands in for
// routing since there's only three destinations and no deep-linking need.
// Swap in react-router if the app grows shareable URLs per view.
export default function App() {
  const [view, setView] = useState('dashboard');

  return (
    <div className="app-shell">
      <Header active={view} onChange={setView} />

      {view === 'dashboard' && <Dashboard />}
      {view === 'achievements' && <AchievementsPanel />}
      {view === 'leaderboard' && <Leaderboard />}

      <footer className="app-footer">Waypoint — mock data only, no backend attached.</footer>
    </div>
  );
}
