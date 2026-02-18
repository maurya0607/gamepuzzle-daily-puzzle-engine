import { calculateStreak } from "../components/streak/streakUtils";

describe("Streak System Tests", () => {
  test("should calculate streak correctly", () => {
    const days = ["2026-02-14", "2026-02-15", "2026-02-16"];
    const streak = calculateStreak(days);

    expect(streak).toBe(3);
  });

  test("should reset streak if gap found", () => {
    const days = ["2026-02-14", "2026-02-16"];
    const streak = calculateStreak(days);

    expect(streak).toBe(1);
  });
});
