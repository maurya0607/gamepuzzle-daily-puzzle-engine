// components/heatmap/HeatmapGrid.js

import { generateHeatmapData } from "./heatmapUtils";
import HeatmapCell from "./HeatmapCell";

export default function HeatmapGrid({ days = 30 }) {
  const data = generateHeatmapData(days);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-lg font-bold mb-4">Activity Heatmap</h2>

      <div className="grid grid-cols-10 gap-1">
        {data.map((item, index) => (
          <HeatmapCell
            key={index}
            value={item.value}
            date={item.date}
          />
        ))}
      </div>
    </div>
  );
}
