"use client";
import { useState } from "react";

export default function LogicPuzzle({ puzzle, onSubmit }) {
  const [input, setInput] = useState("");

  return (
    <div className="space-y-4 text-center">

      <h2 className="text-xl font-semibold text-white">
        {puzzle.question}
      </h2>

      <input
        placeholder="Enter your answer..."
        // className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-500 focus:ring-2 focus:ring-purple-500"
        className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={() => {
          onSubmit(input);
          setInput("");
        }}
        className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg font-bold transition"
      >
        Submit Answer
      </button>

    </div>
  );
}
