// src/utils/shuffle.js
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(questionBank) {
  if (!questionBank || !Array.isArray(questionBank)) return [];
  // Return the full ordered 100 questions with dynamically shuffled MCQ options
  return questionBank.map((q) => ({
    ...q,
    options: Array.isArray(q.options) ? shuffleArray(q.options) : q.options,
  }));
}
