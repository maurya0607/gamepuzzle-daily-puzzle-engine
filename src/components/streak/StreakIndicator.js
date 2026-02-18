"use client";

import { useEffect, useState } from "react";
import {
  calculateStreak,
  loadActivity,
  saveActivity,
} from "./streakUtils";

export default function StreakIndicator() {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    // Save today as active day
    const dates = saveActivity();
    setStreak(calculateStreak(dates));
  }, []);

  return (
    <div className="flex items-center gap-3 bg-orange-100 text-orange-700 px-4 py-2 rounded-lg shadow">
      <span className="text-2xl">🔥</span>
      <div>
        <p className="text-sm font-medium">Daily Streak</p>
        <p className="text-xl font-bold">{streak} days</p>
      </div>
    </div>
  );
}
