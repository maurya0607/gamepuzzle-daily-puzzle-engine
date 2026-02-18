"use client";

import { useState } from "react";
import PuzzleEngine from "./PuzzleEngine";

export default function PuzzleWrapper() {
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [key, setKey] = useState(0); // reset PuzzleEngine

  function handleGameOver(finalScore) {
    setGameOver(true);
    setScore(finalScore);
  }

  function restartGame() {
    setScore(0);
    setLives(3);
    setGameOver(false);
    setKey((k) => k + 1); // force re-mount PuzzleEngine
  }

  //  GAME OVER SCREEN
  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
        <div className="bg-gray-900 p-10 rounded-xl shadow-xl border border-gray-700 text-center max-w-md w-full">

          <h1 className="text-3xl font-bold text-red-500">Game Over 😢</h1>

          <p className="mt-4 text-xl font-semibold">
            Final Score: <span className="text-green-400">{score}</span>
          </p>

          <button
            onClick={restartGame}
            className="mt-6 w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg font-bold transition"
          >
            🔄 Restart Game
          </button>

        </div>
      </div>
    );
  }

  //  GAME ENGINE
  return (
    <PuzzleEngine
      key={key} // important for restart reset
      score={score}
      setScore={setScore}
      lives={lives}
      setLives={setLives}
      onGameOver={handleGameOver}
    />
  );
}

 