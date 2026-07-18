// Small set of hand-picked line icons used for habits and achievement
// categories. Kept as one file so the visual weight (stroke width, size)
// stays consistent across the app.

const paths = {
  run: 'M13 4a2 2 0 100 4 2 2 0 000-4zM9 21l2-6-2.5-2 1-5 4 1 2 3h3M7 21l2-4',
  book: 'M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5v-15zM4 20.5A2.5 2.5 0 016.5 18H20',
  water: 'M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z',
  moon: 'M20 14.5A8.5 8.5 0 119.5 4 6.8 6.8 0 0020 14.5z',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 11-3-3 3 3 0 013 3zM20 16a3 3 0 11-3-3 3 3 0 013 3z',
  milestone: 'M6 21V4m0 0h11l-2.5 3.5L17 11H6',
  consistency: 'M4 12a8 8 0 018-8m8 8a8 8 0 01-8 8m0-16v3m0 10v3m8-8h-3M7 12H4',
  social: 'M17 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1m18 0v-1a4 4 0 00-3-3.87M14 7a4 4 0 11-8 0 4 4 0 018 0zm7 4a3 3 0 10-2-5.24',
  hidden: 'M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7zM12 15a3 3 0 100-6 3 3 0 000 6z',
  flame: 'M12 2s-5 5.5-5 10a5 5 0 0010 0c0-1.5-.7-2.7-1.5-3.7.2 1-.2 2-1 2.4C15 9 14 7 14 5c-1 1.3-2 2.7-2-3z',
};

export default function Icon({ name, size = 18, className = '' }) {
  const d = paths[name] || paths.milestone;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
