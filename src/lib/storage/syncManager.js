"use client";

import { getCache, setCache } from "./localCache";
import { getAllActivity } from "./indexedDB";

// Check online status
export function isOnline() {
  return typeof navigator !== "undefined" && navigator.onLine;
}

// Sync local data to server (dummy API ready)
export async function syncToServer() {
  if (!isOnline()) return { status: "offline" };

  try {
    const localData = await getAllActivity();

    setCache("lastSync", Date.now());

    return { status: "synced", count: localData.length };
  } catch (err) {
    console.error("Sync failed:", err);
    return { status: "error" };
  }
}

// Auto sync on reconnect
export function registerAutoSync() {
  if (typeof window === "undefined") return;

  window.addEventListener("online", () => {
    syncToServer();
  });
}
