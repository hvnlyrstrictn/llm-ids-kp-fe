import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const HistoryTable = ({ logs, range, setRange, customRange, setCustomRange }) => {
  const [startDate, setStartDate] = React.useState(null);
  const [endDate, setEndDate] = React.useState(null);
  const [showCustomDateModal, setShowCustomDateModal] = React.useState(false);

  return (
    <div className="bg-white rounded-lg p-4 shadow border border-[var(--color-outline)] mt-4 text-[var(--color-text)]">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="border-b border-[var(--color-outline)] bg-gray-50">
            <th className="py-2 px-3 w-[150px]">
              <div className="flex items-center gap-2">
                Timestamp
                <select
                  className="text-sm border rounded px-1 py-0.5"
                  value={range}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRange(val);
                    if (val === "custom") setShowCustomDateModal(true);
                  }}
                >
                  {[
                    { label: "Last 24 hours", value: "24h" },
                    { label: "Last 7 days", value: "7d" },
                    { label: "Last 30 days", value: "30d" },
                    { label: "Last 3 month", value: "3m" },
                    { label: "Last 6 month", value: "6m" },
                    { label: "Custom", value: "custom" },
                  ].map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </th>
            <th className="py-2 px-3 w-[130px]">Attack Type</th>
            <th className="py-2 px-3 w-[130px]">Source IP</th>
            <th className="py-2 px-3 w-[130px]">Dest IP</th>
            <th className="py-2 px-3 w-[80px]">Src Port</th>
            <th className="py-2 px-3 w-[80px]">Dst Port</th>
            <th className="py-2 px-3 w-[90px]">Protocol</th>
            <th className="py-2 px-3">Description</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, i) => (
            <tr
              key={i}
              className={`border-b border-[var(--color-outline)] text-sm ${
                i % 2 === 0 ? "bg-gray-50" : "bg-white"
              } hover:bg-gray-100`}
            >
              <td className="py-2 px-3">{log.time}</td>
              <td
                className={`py-2 px-3 font-bold ${
                  log.status === "benign"
                    ? "text-[var(--color-success)]"
                    : log.status === "malicious"
                    ? "text-[var(--color-danger)]"
                    : log.status === "noteworthy"
                    ? "text-[var(--color-warning)]"
                    : ""
                }`}
              >
                {log.attackType}
              </td>
              <td className="py-2 px-3">{log.source}</td>
              <td className="py-2 px-3">{log.destination}</td>
              <td className="py-2 px-3">{log.sourcePort}</td>
              <td className="py-2 px-3">{log.destPort}</td>
              <td className="py-2 px-3">{log.protocol}</td>
              <td className="py-2 px-3 max-w-[250px] whitespace-normal break-words">
                {log.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* === Modal for custom date === */}
      {showCustomDateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[320px] space-y-4 text-[#202C38]">
            <h2 className="text-lg font-semibold">Select Custom Range</h2>
            <div className="flex flex-col gap-3">
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                placeholderText="Start Date"
                className="border border-[var(--color-outline)] rounded px-3 py-1 text-sm"
              />
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                placeholderText="End Date"
                className="border border-[var(--color-outline)] rounded px-3 py-1 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1 text-sm font-medium">
              <button
                onClick={() => setShowCustomDateModal(false)}
                className="text-[#3C4C5E] hover:underline"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (startDate && endDate) {
                    setCustomRange({ start: startDate, end: endDate });
                  }
                  setShowCustomDateModal(false);
                }}
                className="bg-[var(--color-primary)] text-white px-3 py-1 rounded hover:brightness-110"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryTable;