describe("Score Validator Tests", () => {
  const validateScore = (score, lives) => {
    if (score < 0 || lives < 0) return false;
    if (score > 100000) return false;
    return true;
  };

  test("should accept valid score", () => {
    expect(validateScore(500, 3)).toBe(true);
  });

  test("should reject negative score", () => {
    expect(validateScore(-10, 3)).toBe(false);
  });

  test("should reject cheating high score", () => {
    expect(validateScore(999999, 3)).toBe(false);
  });
});
