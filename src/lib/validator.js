
export function validateAnswer(input, puzzle) {
  if (!puzzle) return false;

  // Math puzzles (numeric)
  if (puzzle.type === "math") {
    return Number(input) === Number(puzzle.answer);
  }

  // Logic & Word puzzles (string)
  if (puzzle.type === "logic" || puzzle.type === "word") {
    return String(input).trim().toLowerCase() ===
           String(puzzle.answer).trim().toLowerCase();
  }

  return false;
}

