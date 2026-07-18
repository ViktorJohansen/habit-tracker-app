// Mock data layer — stands in for the API endpoints described in the product
// spec (e.g. GET /api/users/me/gamification, GET /api/leaderboard/friends).
// Swap these exports for real fetch calls once a backend exists; every
// component below only depends on this shape, not on how it's produced.

export const currentUser = {
  name: 'Jordan Reyes',
  handle: '@jordan.r',
  level: 12,
  xpCurrent: 340,
  xpToNextLevel: 1300, // Level N requires N^2 * 100 XP (per FR-13)
  pointsAvailable: 890,
  pointsLifetime: 15420,
  streakFreezesRemaining: 1,
  joinedDaysAgo: 47,
};

// FR-13: Level N requires N^2 * 100 XP
export function xpRequiredForLevel(level) {
  return level * level * 100;
}

export const habits = [
  {
    id: 'h1',
    name: 'Morning run',
    icon: 'run',
    cadence: 'Daily',
    currentStreak: 23,
    longestStreak: 41,
    completedToday: true,
    history: [1, 1, 1, 1, 0, 1, 1], // last 7 days, most recent last
  },
  {
    id: 'h2',
    name: 'Read 20 pages',
    icon: 'book',
    cadence: 'Daily',
    currentStreak: 9,
    longestStreak: 34,
    completedToday: true,
    history: [1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: 'h3',
    name: 'Drink 8 glasses of water',
    icon: 'water',
    cadence: 'Daily',
    currentStreak: 4,
    longestStreak: 12,
    completedToday: false,
    history: [1, 0, 1, 1, 1, 1, 0],
  },
  {
    id: 'h4',
    name: 'No screens after 10pm',
    icon: 'moon',
    cadence: 'Daily',
    currentStreak: 62,
    longestStreak: 62,
    completedToday: true,
    history: [1, 1, 1, 1, 1, 1, 1],
  },
  {
    id: 'h5',
    name: 'Practice guitar',
    icon: 'music',
    cadence: '5x / week',
    currentStreak: 2,
    longestStreak: 18,
    completedToday: false,
    history: [1, 1, 0, 0, 1, 0, 0],
  },
];

// Streak milestone multipliers, per FR-02
export const streakMilestones = [
  { days: 7, multiplier: 1.5 },
  { days: 14, multiplier: 2 },
  { days: 30, multiplier: 3 },
  { days: 60, multiplier: 4 },
  { days: 90, multiplier: 5 },
];

export function multiplierForStreak(days) {
  let m = 1;
  for (const tier of streakMilestones) {
    if (days >= tier.days) m = tier.multiplier;
  }
  return m;
}

// FR-19/FR-24: achievements across categories with rarity + hidden flag
export const achievements = [
  {
    id: 'a1',
    name: 'First Step',
    category: 'Milestone',
    rarity: 'Common',
    description: 'Complete your first habit.',
    earned: true,
    earnedDaysAgo: 47,
    progress: 1,
    goal: 1,
    hidden: false,
  },
  {
    id: 'a2',
    name: 'Week Warrior',
    category: 'Consistency',
    rarity: 'Common',
    description: 'Hit a 7-day streak on any habit.',
    earned: true,
    earnedDaysAgo: 40,
    progress: 7,
    goal: 7,
    hidden: false,
  },
  {
    id: 'a3',
    name: 'Month Master',
    category: 'Consistency',
    rarity: 'Rare',
    description: 'Hit a 30-day streak on any habit.',
    earned: true,
    earnedDaysAgo: 12,
    progress: 62,
    goal: 30,
    hidden: false,
  },
  {
    id: 'a4',
    name: 'Century Club',
    category: 'Milestone',
    rarity: 'Rare',
    description: 'Complete 100 total habits.',
    earned: true,
    earnedDaysAgo: 5,
    progress: 132,
    goal: 100,
    hidden: false,
  },
  {
    id: 'a5',
    name: 'Perfect Week',
    category: 'Consistency',
    rarity: 'Epic',
    description: 'Complete every habit, every day, for 7 days straight.',
    earned: false,
    progress: 4,
    goal: 7,
    hidden: false,
  },
  {
    id: 'a6',
    name: 'Year of Growth',
    category: 'Consistency',
    rarity: 'Legendary',
    description: 'Reach a 365-day streak on one habit.',
    earned: false,
    progress: 62,
    goal: 365,
    hidden: false,
  },
  {
    id: 'a7',
    name: 'Social Butterfly',
    category: 'Social',
    rarity: 'Common',
    description: 'Join 5 challenges.',
    earned: false,
    progress: 2,
    goal: 5,
    hidden: false,
  },
  {
    id: 'a8',
    name: 'Champion',
    category: 'Social',
    rarity: 'Rare',
    description: 'Win a challenge.',
    earned: false,
    progress: 0,
    goal: 1,
    hidden: false,
  },
  {
    id: 'a9',
    name: 'Early Bird',
    category: 'Hidden',
    rarity: 'Rare',
    description: 'Complete a habit before 6 AM.',
    earned: true,
    earnedDaysAgo: 21,
    progress: 1,
    goal: 1,
    hidden: true,
  },
  {
    id: 'a10',
    name: 'Night Owl',
    category: 'Hidden',
    rarity: 'Rare',
    description: 'Complete a habit after 11 PM.',
    earned: false,
    progress: 0,
    goal: 1,
    hidden: true,
  },
];

// FR-28/US-12: friend leaderboard, weekly points, opt-in
export const leaderboard = [
  { rank: 1, name: 'Priya Nair', handle: '@priya.n', points: 1840, level: 15, you: false },
  { rank: 2, name: 'Marcus Webb', handle: '@marcusw', points: 1615, level: 13, you: false },
  { rank: 3, name: 'Jordan Reyes', handle: '@jordan.r', points: 1490, level: 12, you: true },
  { rank: 4, name: 'Sofia Chen', handle: '@sofiac', points: 1220, level: 11, you: false },
  { rank: 5, name: 'Diego Alvarez', handle: '@diegoa', points: 980, level: 9, you: false },
  { rank: 6, name: 'Amara Obi', handle: '@amara.o', points: 845, level: 8, you: false },
];
