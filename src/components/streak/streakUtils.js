// Get today's date (YYYY-MM-DD)
export function getToday() {
  return new Date().toISOString().split("T")[0];
}

// Calculate streak from activity dates
export function calculateStreak(dates = []) {
  if (!dates.length) return 0;

  const sorted = [...dates].sort();
  let streak = 1;

  for (let i = sorted.length - 1; i > 0; i--) {
    const current = new Date(sorted[i]);
    const prev = new Date(sorted[i - 1]);

    const diff = (current - prev) / (1000 * 60 * 60 * 24);

    if (diff === 1) streak++;
    else break;
  }

  return streak;
}

// Save streak locally (can replace with DB later)
export function saveActivity() {
  const today = getToday();
  const data = JSON.parse(localStorage.getItem("activityDates") || "[]");

  if (!data.includes(today)) {
    data.push(today);
    localStorage.setItem("activityDates", JSON.stringify(data));
  }

  return data;
}

// Load streak data
export function loadActivity() {
  return JSON.parse(localStorage.getItem("activityDates") || "[]");
}
