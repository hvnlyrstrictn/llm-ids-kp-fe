import React from "react";
import { Info, AlertTriangle } from "lucide-react";

const Events = ({ data = [] }) => {
  const ONE_HOUR = 60 * 60 * 1000; // 1 hour in milliseconds
  const now = Date.now();

  // Filter data for the last hour
  const lastHourLogs = data.filter((d) => {
    const logTime = Date.parse(d.time);
    return now - logTime <= ONE_HOUR;
  });

  const totalEvents = lastHourLogs.length;
  const alerts = lastHourLogs.filter((d) => d.status === "malicious").length;

  return (
    <div className="relative bg-[var(--color-surface)] p-6 rounded-lg border border-[var(--color-outline)] mb-2">
      {/* Floating Label */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-[2px] text-sm font-black border rounded-full border-[var(--color-outline)] text-[var(--color-text)]">
        EVENTS
      </div>

      <div className="grid grid-cols-2 divide-x mt-4 text-center">
        {/* Total Events */}
        <div className="space-y-1 px-4">
          <div className="flex justify-center">
            <div className="bg-[#DCD8FF] text-[#3E30D9] rounded-md p-1">
              <Info size={20} />
            </div>
          </div>
          <div className="text-sm text-[var(--color-muted)]">Total events</div>
          <div className="text-4xl font-semibold text-[var(--color-text)]">{totalEvents}</div>
          <div className="text-sm text-[var(--color-muted)]">In the last 1 hour</div>
        </div>

        {/* Alerts */}
        <div className="space-y-1 px-4">
          <div className="flex justify-center">
            <div className="bg-[#FFD4D4] text-[#ED3939] rounded-md p-1">
              <AlertTriangle size={20} />
            </div>
          </div>
          <div className="text-sm text-[var(--color-muted)]">Alerts</div>
          <div className="text-4xl font-semibold text-[var(--color-text)]">{alerts}</div>
          <div className="text-sm text-[var(--color-muted)]">In the last 1 hour</div>
        </div>
      </div>
    </div>
  );
};

export default Events;