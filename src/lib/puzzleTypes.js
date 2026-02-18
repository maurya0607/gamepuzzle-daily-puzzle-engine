export const PUZZLE_TYPES = ["math", "pattern"];

export function getRandomPuzzleType() {
  return PUZZLE_TYPES[Math.floor(Math.random() * PUZZLE_TYPES.length)];
}
