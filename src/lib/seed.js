 

import SHA256 from "crypto-js/sha256";

/**
 * Generate deterministic daily seed using date + secret
 * @param {string} date - YYYY-MM-DD format recommended
 * @returns {string} hashed seed
 */
export function generateSeed(date) {
  const SECRET_KEY = "DAILY_SECRET_2026"; // ❌ DO NOT CHANGE (your data)

  if (!date) {
    throw new Error("Date is required to generate seed");
  }

  return SHA256(date + SECRET_KEY).toString();
}
