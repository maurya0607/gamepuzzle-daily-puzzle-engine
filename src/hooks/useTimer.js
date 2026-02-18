"use client";
import { useState, useEffect } from "react";

export function useTimer(initialTime = 60) {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // ✅ RESET FUNCTION
  const reset = () => setTimeLeft(initialTime);

  return { timeLeft, reset };
}
