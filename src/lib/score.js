 
 
//  Score Calculation Logic (No Change)
// Calculate Score Function
export function calculateScore({
  isCorrect,
  base = 10,
  timeTaken = 0,
  hintsUsed = 0,
}) {
  if (!isCorrect) return 0;

  const timeBonus = Math.max(0, 60 - timeTaken);
  const hintPenalty = hintsUsed * 5;

  return Math.max(0, base + timeBonus - hintPenalty);
}


// Save Score Function
export async function saveScore(username, email, score) {
  try {
    if (!username || score == null) {
      throw new Error("Invalid username or score");
    }

    const response = await fetch("/api/leaderboard", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email: email || null,
        score,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to save score");
    }

    return { success: true };

  } catch (err) {
    console.error("Score Save Error:", err);
    return { success: false, message: err.message };
  }
}
