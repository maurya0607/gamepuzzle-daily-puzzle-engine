 
"use client";
import { useState, useEffect } from "react";
import { getMathPuzzle, getLogicPuzzle, getWordPuzzle } from "@/data/puzzleTemplates";

const puzzleTypes = ["math", "logic", "word"];

export function usePuzzle() {
  const [index, setIndex] = useState(0);
  const [puzzle, setPuzzle] = useState(null);

  function getPuzzle(type) {
    if (type === "math") return getMathPuzzle();
    if (type === "logic") return getLogicPuzzle();
    if (type === "word") return getWordPuzzle();
  }

  // ✅ Run only on client (important)
  useEffect(() => {
    setPuzzle(getPuzzle("math"));
  }, []);

  function nextPuzzle() {
    const nextIndex = (index + 1) % puzzleTypes.length;
    const nextType = puzzleTypes[nextIndex];

    setIndex(nextIndex);
    setPuzzle(getPuzzle(nextType));
  }

  return { puzzle, nextPuzzle };
}
