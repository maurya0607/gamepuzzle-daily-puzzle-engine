
"use client";

import { useState, useCallback } from "react";
import PuzzleEngine from "@/components/puzzles/PuzzleEngine";
import { saveScore } from "@/lib/score";

export default function PuzzleGamePage() {
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameKey, setGameKey] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleGameOver = useCallback(() => {
    setGameOver(true);
  }, []);

  const handleSubmitScore = async () => {
    setSubmitting(true);

    // Get logged in user from cookie
    const cookieUser = document.cookie
      .split("; ")
      .find((row) => row.startsWith("user="));

    if (!cookieUser) {
      alert("Please login first.");
      return;
    }

    const user = JSON.parse(
      decodeURIComponent(cookieUser.split("=")[1])
    );

    await saveScore(user.email, score);

    alert("Score submitted to leaderboard!");

    setSubmitting(false);
    setGameOver(false);
    setScore(0);
    setLives(3);
    setGameKey(prev => prev + 1);
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-black via-gray-900 to-black flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-4xl">

        <div className="text-center mb-8">
          <div className="flex items-center gap-2 justify-center">
            <img src="/img/game-logo.jpg" className="h-10 w-12" />
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Puzzle Game
            </h1>
          </div>
          <p className="text-gray-400 mt-2 text-sm">
            Solve puzzles, earn points, and keep your streak alive.
          </p>
        </div>

        <div className="bg-[#0f172a] border border-gray-700 rounded-2xl shadow-2xl p-6 md:p-8">

          {!gameOver ? (
            <PuzzleEngine
              key={gameKey}
              score={score}
              setScore={setScore}
              lives={lives}
              setLives={setLives}
              onGameOver={handleGameOver}
            />
          ) : (
            <div className="text-center space-y-6">
              
              <div className="flex items-center gap-2 justify-center">
            <img src="/img/gameover.jpg" className="h-8 w-8" />
            <h2 className="text-2xl font-bold text-white">
                 Game Over!
              </h2>
          </div>
              <p className="text-gray-400">
                Your Final Score: <span className="text-white font-bold">{score}</span>
              </p>

              <button
                onClick={handleSubmitScore}
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
              >
                {submitting ? "Submitting..." : "Submit Score to Leaderboard"}
              </button>
            </div>
          )}

        </div>

      </div>
    </main>
  );
}
