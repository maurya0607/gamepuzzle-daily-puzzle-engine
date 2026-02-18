 
// export function getMathPuzzle() {
//   const puzzles = [
//     { type: "math", question: "5 + 3 = ?", answer: 8 },
//     { type: "math", question: "10 - 4 = ?", answer: 6 },
//   ];
//   return puzzles[Math.floor(Math.random() * puzzles.length)];
// }

// export function getLogicPuzzle() {
//   const puzzles = [
//     { type: "logic", question: "Which is bigger? Elephant or Ant?", answer: "Elephant" },
//     { type: "logic", question: "Sun rises from?", answer: "East" },
//   ];
//   return puzzles[Math.floor(Math.random() * puzzles.length)];
// }

// export function getWordPuzzle() {
//   const puzzles = [
//     { type: "word", question: "Spell 'Puzzl' correctly", answer: "Puzzle" },
//     { type: "word", question: "Opposite of Hot?", answer: "Cold" },
//   ];
//   return puzzles[Math.floor(Math.random() * puzzles.length)];
// }


export function getMathPuzzle() {
  const puzzles = [
    { type: "math", question: "5 + 3 = ?", answer: 8 },
    { type: "math", question: "10 - 4 = ?", answer: 6 },
    { type: "math", question: "6 × 2 = ?", answer: 12 },
    { type: "math", question: "9 ÷ 3 = ?", answer: 3 },
    { type: "math", question: "7 + 5 = ?", answer: 12 },
    { type: "math", question: "15 - 7 = ?", answer: 8 },
    { type: "math", question: "4 × 3 = ?", answer: 12 },
    { type: "math", question: "16 ÷ 4 = ?", answer: 4 },
    { type: "math", question: "8 + 9 = ?", answer: 17 },
    { type: "math", question: "20 - 5 = ?", answer: 15 },
  ];
  return puzzles[Math.floor(Math.random() * puzzles.length)];
}

export function getLogicPuzzle() {
  const puzzles = [
    { type: "logic", question: "Which is bigger? Elephant or Ant?", answer: "Elephant" },
    { type: "logic", question: "Sun rises from?", answer: "East" },
    { type: "logic", question: "Which is heavier? Iron or Cotton?", answer: "Iron" },
    { type: "logic", question: "How many days in a week?", answer: "7" },
    { type: "logic", question: "Which is faster? Car or Bicycle?", answer: "Car" },
    { type: "logic", question: "Which is hot? Ice or Fire?", answer: "Fire" },
    { type: "logic", question: "Which animal says Meow?", answer: "Cat" },
    { type: "logic", question: "Which is a fruit? Apple or Car?", answer: "Apple" },
    { type: "logic", question: "Which is bigger? Sun or Moon?", answer: "Sun" },
    { type: "logic", question: "Which is used to write? Pen or Shoe?", answer: "Pen" },
  ];
  return puzzles[Math.floor(Math.random() * puzzles.length)];
}

export function getWordPuzzle() {
  const puzzles = [
    { type: "word", question: "Spell 'Puzzl' correctly", answer: "Puzzle" },
    { type: "word", question: "Opposite of Hot?", answer: "Cold" },
    { type: "word", question: "Opposite of Big?", answer: "Small" },
    { type: "word", question: "Opposite of Day?", answer: "Night" },
    { type: "word", question: "Spell 'Gam' correctly", answer: "Game" },
    { type: "word", question: "Spell 'Progrm' correctly", answer: "Program" },
    { type: "word", question: "Opposite of Up?", answer: "Down" },
    { type: "word", question: "Opposite of Fast?", answer: "Slow" },
    { type: "word", question: "Spell 'Cod' correctly", answer: "Code" },
    { type: "word", question: "Opposite of Happy?", answer: "Sad" },
  ];
  return puzzles[Math.floor(Math.random() * puzzles.length)];
}
