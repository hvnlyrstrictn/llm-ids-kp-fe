import React from "react";

const colorForStatus = (s) => {
  switch (s) {
    case "benign": return "text-[var(--color-success)]";
    case "malicious": return "text-[var(--color-danger)]";
    case "noteworthy": return "text-[var(--color-warning)]"; // make sure this CSS var exists
    default: return "";
  }
};

const fmtHost = (ip, port) => {
  if (!ip || ip === "-") return "-";
  return port && port !== "-" ? `${ip}:${port}` : ip;
};

const AlertTable = ({ data = [] }) => (
  <div className="px-4 md:px-8 py-6">
    <div className="overflow-x-auto bg-[var(--color-surface)] rounded-lg border border-[var(--color-outline)]">
      <table className="min-w-full text-sm text-left text-[var(--color-text)]">
        <thead className="border-b-2 border-[var(--color-outline)]">
          <tr>
            <th className="px-4 py-3 font-black">ID</th>
            <th className="px-4 py-3 font-black">Time</th>
            <th className="px-4 py-3 font-black">Attack Type</th>
            <th className="px-4 py-3 font-black">Protocol</th>
            <th className="px-4 py-3 font-black">Source</th>
            <th className="px-4 py-3 font-black">Destination</th>
            <th className="px-4 py-3 font-black">Description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry, idx) => (
            <tr key={entry.id ?? idx} className="border-b-2 border-[var(--color-outline)]">
              <td className="px-4 py-3">{idx + 1}</td>
              <td className="px-4 py-3 whitespace-nowrap">{entry.time || "-"}</td>
              <td className={`px-4 py-3 font-black ${colorForStatus(entry.status)}`}>
                {entry.attackType || "-"}
              </td>
              <td className="px-4 py-3">{entry.protocol || "-"}</td>
              <td className="px-4 py-3">
                {fmtHost(entry.source, entry.sourcePort)}
              </td>
              <td className="px-4 py-3">
                {fmtHost(entry.destination, entry.destPort)}
              </td>
              <td className="px-4 py-3">{entry.description || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AlertTable;