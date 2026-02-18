 
"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import dynamic from "next/dynamic";
import PuzzleEngine from "@/components/puzzles/PuzzleEngine";
import StreakIndicator from "@/components/streak/StreakIndicator";

// Heatmap SSR disable
const HeatmapGrid = dynamic(() => import("@/components/heatmap/HeatmapGrid"), {
  ssr: false,
  loading: () => <p className="text-gray-400">Loading heatmap...</p>,
});

export default function Home() {
  const pathname = usePathname();

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const handleGameOver = (finalScore) => {
    alert(`Game Over! Final Score: ${finalScore}`);
  };


  if (pathname !== "/puzzle-game") {
    return (
      <main className="min-h-screen bg-linear-to-br from-black via-gray-900 to-black flex items-center justify-center px-6">

        <div className="max-w-3xl text-center">

          {/* Badge */}
          <div className="inline-block bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full text-sm mb-6 border border-blue-500/30">
            🎯 Daily Brain Challenge Platform
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
            Welcome to <span className="text-blue-500">Bluestock Puzzle</span>
          </h1>

          {/* Description */}
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Sharpen your mind with daily math, logic, and word puzzles.
            Compete, track your streak, and climb the leaderboard.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="/puzzle-game"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition shadow-lg"
            >
              <img
                src="/img/Rock.png"   // 👈 apni image ka path
                className="h-6 w-6"
                alt="Play Icon"
              />
              Start Playing
            </a>

            <a
              href="/leaderboard"
              className="flex items-center gap-2 border border-gray-600 hover:border-white text-gray-300 hover:text-white px-6 py-3 rounded-xl transition"
            >
              <img
                src="/img/Score.png"   // 👈 apni image ka path
                className="h-6 w-6"
                alt="Play Icon"
              />
              View Leaderboard
            </a>
          </div>

        </div>

      </main>
    );
  }


  // Agar /puzzle-game hai tab pura game render hoga
  return (
    <main className="min-h-screen bg-[#0f172a] text-white px-4 py-6">

      {/* Top Stats */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-linear-to-br from-blue-600 to-blue-700 p-6 rounded-2xl shadow-lg text-center">
          <p className="text-sm opacity-80">Score</p>
          <h2 className="text-3xl font-bold mt-1">{score}</h2>
        </div>

        <div className="bg-linear-to-br from-red-600 to-red-700 p-6 rounded-2xl shadow-lg text-center">
          <p className="text-sm opacity-80">Lives</p>
          {/* <h2 className="text-3xl font-bold mt-1">{lives} ❤️</h2> */}
          <div className="flex items-center gap-2">
            <img src="/img/Dil.png" className="h-6 w-6" />
            <h1 className="text-2xl font-bold">{lives}</h1>
          </div>
        </div>

        <div className="bg-linear-to-br from-orange-500 to-orange-600 p-6 rounded-2xl shadow-lg flex items-center justify-center">
          <StreakIndicator />
        </div>

      </section>

      {/* Puzzle Section */}
      <section className="max-w-6xl mx-auto mt-8">
        <div className="bg-linear-to-br from-[#020617] border border-gray-700 rounded-2xl p-8 shadow-2xl">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="md:col-span-2 bg-[#020617] border border-gray-600 rounded-xl p-6 shadow-inner">
              <PuzzleEngine
                score={score}
                setScore={setScore}
                lives={lives}
                setLives={setLives}
                onGameOver={handleGameOver}
              />
            </div>

            <div className="bg-[#020617] border border-gray-600 rounded-xl p-6 flex flex-col gap-6">

              <div className="bg-blue-600/20 p-4 rounded-lg">
                <p className="text-sm opacity-80">Current Score</p>
                <h3 className="text-2xl font-bold">{score}</h3>
              </div>

              <div className="bg-red-600/20 p-4 rounded-lg">
                <p className="text-sm opacity-80">Remaining Lives</p>
                <h3 className="text-2xl font-bold">{lives} ❤️</h3>
              </div>

              <div className="bg-orange-500/20 p-4 rounded-lg">
                <p className="text-sm opacity-80">Daily Streak</p>
                <StreakIndicator />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Heatmap */}
      <section className="max-w-7xl mx-auto bg-white rounded-2xl p-6 mt-12 shadow-xl">
        <h2 className="text-black text-xl font-semibold mb-4">
          📊 Activity Heatmap
        </h2>

        <div className="overflow-x-auto">
          <HeatmapGrid days={50} />
        </div>
      </section>

    </main>
  );
}
