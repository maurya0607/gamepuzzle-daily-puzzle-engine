"use client";
import { useState } from "react";

export default function MathPuzzle({ puzzle, onSubmit }) {
  const [answer, setAnswer] = useState("");

  return (
    <div className="space-y-4 text-center">

      {/* Question */}
      <h2 className="text-xl font-semibold text-white">
        {puzzle.question}
      </h2>

      {/* Input Box */}
      <input
        type="number"
        placeholder="Enter your answer..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Submit Button */}
      <button
        onClick={() => {
          onSubmit(answer);
          setAnswer("");
        }}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition"
      >
        Submit Answer
      </button>

    </div>
  );
}
















 