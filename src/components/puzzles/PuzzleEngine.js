
"use client";

import { usePuzzle } from "@/hooks/usePuzzle";
import { useTimer } from "@/hooks/useTimer";
import { useState, useEffect } from "react";

import { calculateScore } from "@/lib/score";
import { validateAnswer } from "@/lib/validator";

import MathPuzzle from "./MathPuzzle";
import LogicPuzzle from "./LogicPuzzle";
import WordPuzzle from "./WordPuzzle";
import { saveScore } from "@/lib/score";

export default function PuzzleEngine({ score, setScore, lives, setLives, onGameOver }) {

  const { puzzle, nextPuzzle } = usePuzzle();
  const { timeLeft, reset } = useTimer(30);

  const [showNext, setShowNext] = useState(false);
  const [message, setMessage] = useState("");

  //  Get logged in user from cookie
  const getLoggedUser = () => {
    const cookieUser = document.cookie
      .split("; ")
      .find((row) => row.startsWith("user="));

    if (!cookieUser) return null;

    try {
      return JSON.parse(decodeURIComponent(cookieUser.split("=")[1]));
    } catch {
      return null;
    }
  };

  // Reset when puzzle changes
  useEffect(() => {
    if (!puzzle) return;
    reset();
    setShowNext(false);
    setMessage("");
  }, [puzzle]);

  if (!puzzle) return null;

  async function handleAnswer(input) {
    const isCorrect = validateAnswer(input, puzzle);

    const points = calculateScore({
      isCorrect,
      timeTaken: 30 - timeLeft,
    });

    if (isCorrect) {
      setScore(prev => prev + points);
      setMessage("🎉 Congratulations! Correct Answer!");
      setShowNext(true);
    }
    else {
      const remaining = lives - 1;
      setLives(remaining);
      setMessage("❌ Wrong Answer!");

      if (remaining <= 0) {
        setMessage("💀 Game Over!");
        onGameOver(score);

        // Save real logged-in user score
        const loggedUser = getLoggedUser();
        if (loggedUser) {
          // await saveScore(loggedUser.email, score);
          await saveScore(
            loggedUser.name || "Guest",
            loggedUser.email || null,
            score
          );

        }
      }
    }
  }
 
  async function handleSaveScore() {
    const loggedUser = getLoggedUser();

    if (!loggedUser) {
      alert("Please login first!");
      return;
    }

    await saveScore(
      loggedUser.name || "Guest",
      loggedUser.email || null,
      score
    );

    alert(" Score saved to Leaderboard!");
  }


  function renderPuzzle() {
    if (puzzle.type === "math")
      return <MathPuzzle puzzle={puzzle} onSubmit={handleAnswer} />;

    if (puzzle.type === "logic")
      return <LogicPuzzle puzzle={puzzle} onSubmit={handleAnswer} />;

    if (puzzle.type === "word")
      return <WordPuzzle puzzle={puzzle} onSubmit={handleAnswer} />;

    return null;
  }

  return (
    <div className="bg-[#0f172a] p-6 rounded-xl shadow-xl border border-gray-700 w-full max-w-md mx-auto">

      {/* Score + Lives */}
      <div className="flex justify-between text-sm text-gray-300 mb-2">
        <span>Score: {score}</span>
        <span>Lives: {lives}</span>
      </div>

      {/* Timer */}
      <div className="text-center text-orange-400 font-bold mb-4">
        ⏱ {timeLeft}s
      </div>

      {/* Puzzle UI */}
      <div className="bg-gray-800 p-4 rounded-lg">
        {renderPuzzle()}
      </div>

      {/* Message */}
      {message && (
        <p className="mt-3 text-center font-bold text-lg text-white">
          {message}
        </p>
      )}

      {/* Next Puzzle Button */}
      {showNext && (
        <button
          onClick={() => {
            setShowNext(false);
            nextPuzzle();
          }}
          className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition"
        >
          Next Puzzle →
        </button>
      )}

      {/* Save to Leaderboard Button */}
      <button
        onClick={handleSaveScore}
        className="mt-3 w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 rounded-lg transition"
      >
        💾 Save Score to Leaderboard
      </button>
    </div>
  );
}



