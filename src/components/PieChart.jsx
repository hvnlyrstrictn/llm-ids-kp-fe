import React from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const getStatusCount = (logs) => {
  const count = {};

  logs.forEach((log) => {
    let type = log.status === "benign" ? "Benign" : log.attackType || "Unknown";

    // ✅ Normalisasi serangan agar nama seragam
    const lower = type.toLowerCase();
    if (lower.includes("brute")) type = "Brute Force";
    else if (lower.includes("scan")) type = "Port Scan";
    else if (lower.includes("ddos") || lower.includes("dos")) type = "DDoS";
    else if (lower.includes("sql")) type = "SQL Injection";
    else if (lower.includes("malware") || lower.includes("trojan") || lower.includes("worm"))
      type = "Malware";
    else if (type !== "Benign")
      type = type
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(" ");

    count[type] = (count[type] || 0) + 1;
  });

  const colors = {
    Benign: "#3E30D9",
    "Brute Force": "#ED3939",
    "Port Scan": "#F4933C",
    DDoS: "#FF5733",
    "SQL Injection": "#008080",
    Malware: "#800080",
    Unknown: "#808080",
  };

  return Object.entries(count).map(([name, value]) => ({
    name,
    value,
    color: colors[name] || "#999999",
  }));
};

const StatusPieChart = ({ data = [] }) => {
  const chartData = getStatusCount(data);

  return (
    <div className="relative bg-[var(--color-surface)] p-4 rounded-lg border border-[var(--color-outline)] overflow-visible mb-2">
      {/* STATUS Oval label (floating on top center) */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-[2px] text-sm font-black border rounded-full border-[var(--color-outline)] text-[var(--color-text)]">
        STATUS
      </div>

      <div className="flex items-center justify-between gap-4 mt-4">
        <ResponsiveContainer width="60%" height={180}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="text-sm space-y-2">
          {chartData.map((entry, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span>{entry.name} ({entry.value})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatusPieChart;