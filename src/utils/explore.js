export const MAX_THROWS = 3;

// PokeAPI capture_rate runs from 3 (legendary) to 255 (very common).
// Chance per throw is 10% at the hardest and 70% at the easiest.
export const catchChance = (captureRate) => 0.1 + 0.6 * (captureRate / 255);

export const difficultyLabel = (captureRate) => {
  if (captureRate >= 150) return "Easy";
  if (captureRate >= 75) return "Medium";
  if (captureRate >= 30) return "Hard";
  return "Very hard";
};

// Pick a wild Pokemon id. Prefers ones not caught yet (75% of the time) so
// exploring keeps turning up new entries.
export const pickEncounterId = (ids, isCaught, random = Math.random) => {
  const uncaught = ids.filter((id) => !isCaught(id));
  const pool = uncaught.length > 0 && random() < 0.75 ? uncaught : ids;
  return pool[Math.floor(random() * pool.length)];
};
