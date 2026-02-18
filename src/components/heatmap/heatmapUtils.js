// components/heatmap/heatmapUtils.js

export function generateHeatmapData(days = 30) {
  const today = new Date();
  const data = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);

    data.push({
      date: date.toISOString().split("T")[0],
      value: Math.floor(Math.random() * 5), // 0-4 activity level
    });
  }

  return data;
}

export function getColorByValue(value) {
  const colors = [
    "bg-gray-200",
    "bg-green-200",
    "bg-green-400",
    "bg-green-600",
    "bg-green-800",
  ];

  return colors[value] || colors[0];
}
