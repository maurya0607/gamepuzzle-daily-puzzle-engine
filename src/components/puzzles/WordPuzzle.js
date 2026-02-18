
"use client";

import { useState } from "react";

export default function WordPuzzle({ puzzle, onSubmit }) {
  const [input, setInput] = useState("");

  return (
    <div className="space-y-4 text-center">

      {/* Question */}
      <h2 className="text-xl font-semibold text-white">
        {puzzle.question}
      </h2>

      {/* Input Box */}
      <input
        type="text"
        placeholder="Type your answer..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
      />

      {/* Submit Button */}
      <button
        onClick={() => {
          onSubmit(input);
          setInput("");
        }}
        className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 rounded-lg transition"
      >
        Submit Answer
      </button>

    </div>
  );
}
