import { generateSeed } from "../lib/seed";

describe("Puzzle Engine Tests", () => {
  test("should generate same seed for same date", () => {
    const date = "2026-02-16";
    const seed1 = generateSeed(date);
    const seed2 = generateSeed(date);

    expect(seed1).toBe(seed2);
  });

  test("should generate different seed for different date", () => {
    const seed1 = generateSeed("2026-02-16");
    const seed2 = generateSeed("2026-02-17");

    expect(seed1).not.toBe(seed2);
  });
});
