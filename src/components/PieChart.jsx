import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const getStatusCount = (logs) => {
  const count = {};

  logs.forEach((log) => {
    // 👇 turn status into a chart label
    let type =
      log.status === "benign"
        ? "Benign"
        : log.status === "noteworthy"
        ? "Noteworthy"
        : log.attackType || "Unknown";

    // 👇 normalize attack names so they’re consistent
    const lower = (type || "").toLowerCase();
    if (type !== "Benign" && type !== "Noteworthy") {
      if (lower.includes("brute")) type = "Brute Force";
      else if (lower.includes("scan")) type = "Port Scan";
      else if (lower.includes("ddos") || lower.includes("dos")) type = "DDoS";
      else if (lower.includes("sql")) type = "SQL Injection";
      else if (lower.includes("malware") || lower.includes("trojan") || lower.includes("worm"))
        type = "Malware";
      else
        type = type
          .split(" ")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(" ");
    }

    count[type] = (count[type] || 0) + 1;
  });

  // 🎨 colors (added Noteworthy = orange)
  const colors = {
    Benign: "#3E30D9",        // purple/blue
    Noteworthy: "#F59E0B",    // orange (VNC etc.)
    "Brute Force": "#ED3939", // red
    "Port Scan": "#F4933C",   // orange-ish
    DDoS: "#FF5733",          // red-orange
    "SQL Injection": "#008080", // teal
    Malware: "#800080",       // purple
    Unknown: "#808080",       // gray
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
              <span>
                {entry.name} ({entry.value})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatusPieChart;