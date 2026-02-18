"use client";

// Save data
export function setCache(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("Cache set error:", err);
  }
}

// Load data
export function getCache(key, fallback = null) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.error("Cache get error:", err);
    return fallback;
  }
}

// Remove cache
export function removeCache(key) {
  localStorage.removeItem(key);
}

// Clear all app cache
export function clearCache() {
  localStorage.clear();
}
