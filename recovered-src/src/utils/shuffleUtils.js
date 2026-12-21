/**
 * Seeded Random Number Generator
 * Uses a simple LCG (Linear Congruential Generator) algorithm
 * This ensures the same seed produces the same sequence of random numbers
 */
function seededRandom(seed) {
  let value = seed;
  return function () {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

/**
 * Get today's date as a seed (YYYYMMDD format)
 * This ensures the shuffle stays the same for 24 hours
 */
export function getTodaySeed() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return parseInt(`${year}${month}${day}`);
}

/**
 * Shuffle array using Fisher-Yates algorithm with a seeded random number generator
 * Same seed will produce the same shuffle order
 * @param {Array} array - Array to shuffle
 * @param {number} seed - Seed for random number generator
 * @returns {Array} - New shuffled array
 */
export function shuffleWithSeed(array, seed) {
  const shuffled = [...array]; // Create a copy to avoid mutating original
  const random = seededRandom(seed);

  // Fisher-Yates shuffle algorithm
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

/**
 * Shuffle array based on today's date
 * This will produce the same order for the entire day
 * @param {Array} array - Array to shuffle
 * @returns {Array} - Shuffled array
 */
export function dailyShuffle(array) {
  const seed = getTodaySeed();
  return shuffleWithSeed(array, seed);
}
