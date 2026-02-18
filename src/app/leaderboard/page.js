"use client";
import { useEffect, useState } from "react";

export default function LeaderboardPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/leaderboard")
      .then(res => res.json())
      .then(setData)
      .catch(err => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="p-8 text-white bg-black min-h-screen">
      {/* <h1 className="text-3xl font-bold mb-4">🏆 Leaderboard</h1> */}
      <div className="flex items-center gap-2">
        <img src="/img/Score.png" className="h-10 w-12" />
        <h1 className="text-3xl font-bold mb-4">Leaderboard</h1>
      </div>

      <table className="w-full border border-gray-700">
        <thead>
          <tr className="bg-gray-800">
            <th className="p-2">Rank</th>
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Score</th>
            <th className="p-2">CreatedAt</th>
          </tr>
        </thead>

         

        <tbody>
          {Array.isArray(data) && data.length > 0 ? (
            data.map((u, i) => (
              <tr key={u.id} className="text-center border-t">
                <td className="p-2">{i + 1}</td>
                <td className="p-2">{u.username}</td>
                <td className="p-2">{u.email || "—"}</td>
                <td className="p-2">{u.score}</td>
                <td className="p-2">
                  {new Date(u.createdAt).toLocaleString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="p-4 text-center">
                No Data Found
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}
