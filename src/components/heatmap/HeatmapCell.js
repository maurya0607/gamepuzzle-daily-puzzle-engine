 

export default function HeatmapCell({ value, date }) {
  const getColor = (v) => {
    if (v === 0) return "bg-gray-200";
    if (v === 1) return "bg-green-200";
    if (v === 2) return "bg-green-400";
    if (v === 3) return "bg-green-600";
    return "bg-green-800";
  };

  return (
    <div
      title={`${date} - Score: ${value}`}
      className={`w-4 h-4 rounded-sm ${getColor(value)} hover:scale-110 transition`}
    />
  );
}
