// src/utils/scoring.js
export function calcXP(attempts = 1, hintsUsed = 0, streak = 0) {
  let base = 20;
  if (attempts === 1) base += 10;
  if (hintsUsed === 0) base += 5;
  const streakBonus = Math.min(streak * 2, 20);
  return base + streakBonus;
}

export function calcStars(correctCount) {
  if (correctCount >= 9) return 3;
  if (correctCount >= 7) return 2;
  if (correctCount >= 5) return 1;
  return 0;
}
