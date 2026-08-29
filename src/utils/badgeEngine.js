// src/utils/badgeEngine.js
export const BADGES = [
  {
    id: 'wonder_scout',
    label: 'Wonder Scout',
    icon: '🔍',
    description: 'Investigated the opening Place Value mystery',
  },
  {
    id: 'story_explorer',
    label: 'Story Explorer',
    icon: '📖',
    description: 'Completed Leo & Maya\'s Market & Factory adventure',
  },
  {
    id: 'block_master',
    label: 'Base-10 Builder',
    icon: '🧱',
    description: 'Built numbers using Hundreds, Tens, and Ones blocks in Simulate',
  },
  {
    id: 'sim_champion',
    label: 'Lab Genius',
    icon: '🧪',
    description: 'Mastered all 4 interactive Place Value Simulate stations',
  },
  {
    id: 'streak_master',
    label: 'On Fire!',
    icon: '🔥',
    description: 'Achieved a streak of 5+ correct answers in Practice',
  },
  {
    id: 'legend_streak',
    label: 'Unstoppable',
    icon: '⚡',
    description: 'Achieved a 10-question streak in Practice Phase',
  },
  {
    id: 'boss_slayer',
    label: 'Boss Conqueror',
    icon: '👑',
    description: 'Defeated a World Boss in the Place Value Kingdom',
  },
  {
    id: 'place_value_master',
    label: 'Grand Place Value Master',
    icon: '🏆',
    description: 'Finished the entire 10-World Practice Journey',
  },
  {
    id: 'reflection_scholar',
    label: 'Deep Thinker',
    icon: '📓',
    description: 'Completed the reflection check & learning journal',
  },
];

export function checkBadges(state) {
  const newBadges = [];

  if (state.phaseComplete?.wonder) newBadges.push('wonder_scout');
  if (state.phaseComplete?.story) newBadges.push('story_explorer');
  if (state.simStationsComplete?.[0]) newBadges.push('block_master');
  if (state.phaseComplete?.simulate) newBadges.push('sim_champion');
  if (state.maxStreak >= 5) newBadges.push('streak_master');
  if (state.maxStreak >= 10) newBadges.push('legend_streak');
  if (state.phaseComplete?.play || (state.currentQuestion >= 100)) newBadges.push('place_value_master');
  if (state.phaseComplete?.reflect) newBadges.push('reflection_scholar');

  return newBadges;
}
