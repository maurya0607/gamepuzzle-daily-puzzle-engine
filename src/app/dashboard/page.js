 

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const cookieUser = document.cookie
      .split("; ")
      .find((row) => row.startsWith("user="));

    if (!cookieUser) {
      router.push("/login");
      return;
    }

    try {
      const value = decodeURIComponent(cookieUser.split("=")[1]);
      setUser(JSON.parse(value));
    } catch {
      router.push("/login");
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* Dashboard Header */}
      <div className="mb-6">
        <div className="flex items-center justify-center gap-2">
          <img src="/img/game-logo.jpg" className="h-10 w-10" />
          <h1 className="text-2xl font-bold">Puzzle Dashboard</h1>
        </div>

        {user && (
          <p className="text-gray-400 mt-1">
            Welcome, <span className="text-green-400 font-semibold">{user.name || user.email}</span>
          </p>
        )}
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Current Streak */}
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 shadow">
          {/* <h3 className="text-lg font-bold">🔥 Current Streak</h3> */}
          <div className="flex items-center gap-2">
            <img src="/img/Current.png" className="h-6 w-6" />
            <h1 className="text-2xl font-bold">Current Streak</h1>
          </div>
          <p className="text-3xl mt-2 text-green-400">12 Days</p>
        </div>

        {/* Total Score */}
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 shadow">
          {/* <h3 className="text-lg font-bold">🏆 Total Score</h3> */}
          <div className="flex items-center gap-2">
            <img src="/img/Score.png" className="h-6 w-6" />
            <h1 className="text-2xl font-bold">Total Score</h1>
          </div>
          <p className="text-3xl mt-2 text-blue-400">2450</p>
        </div>

        {/* Lives */}
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 shadow">
          {/* <h3 className="text-lg font-bold">❤️ Lives</h3> */}
          <div className="flex items-center gap-2">
            <img src="/img/dil.png" className="h-6 w-6" />
            <h3 className="text-2xl font-bold">Lives</h3>
          </div>
          <p className="text-3xl mt-2 text-red-400">3</p>
        </div>

      </div>

      {/* Activity Section */}
      <div className="mt-10 bg-gray-900 p-6 rounded-xl border border-gray-700">
        {/* <h2 className="text-xl font-bold mb-4">📊 Activity Overview</h2> */}
        <div className="flex items-center gap-2">
          <img src="/img/Overview.png" className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Activity Overview</h2>
        </div>
        <p className="text-gray-400">
          Heatmap & game analytics will show here.
        </p>
      </div>

    </div>
  );
}
