import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { mkConfig, generateCsv, download } from "export-to-csv";

const ExportModal = ({ isOpen, onClose, logs = [] }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [format, setFormat] = useState("csv");
  const [filter, setFilter] = useState("all");

  if (!isOpen) return null;

  const parsePorts = (log) => {
    const desc = (log?.description || "").toLowerCase();

    const m = /from\s+(\d{1,3}(?:\.\d{1,3}){3})(?::(\d+))?.*?to\s+(\d{1,3}(?:\.\d{1,3}){3})(?::(\d+))?/i.exec(desc);

    const srcPort = log?.srcPort || (m?.[2] ?? "");
    const dstPort = log?.dstPort || (m?.[4] ?? "");

    // fallback
    const dstMatch = typeof log?.destination === "string" && log.destination.includes(":")
      ? /:(\d+)$/.exec(log.destination)
      : null;

    return {
      srcPort: srcPort || "",
      dstPort: dstPort || dstMatch?.[1] || "", 
    };
  };

  const toStartOfDay = (date) => new Date(date.setHours(0, 0, 0, 0));
  const toEndOfDay = (date) => new Date(date.setHours(23, 59, 59, 999));
  
  const handleExport = () => {
    console.log("Logs to export:", logs);
    if (!Array.isArray(logs) || logs.length === 0) {
      alert("No logs available to export!");
      return;
    }

    let filtered = logs.filter(Boolean); // buang null/undefined

    if (startDate && endDate) {
      const start = toStartOfDay(new Date(startDate));
      const end = toEndOfDay(new Date(endDate));

      filtered = filtered.filter((log) => {
        const logTime = new Date(log.time);
        return logTime >= start && logTime <= end;
      });
    }

    if (filter !== "all") {
      filtered = filtered.filter((log) => log.status === filter);
    }

    if (filtered.length === 0) {
      alert("No logs match your filter!");
      return;
    }

    const cleanLogs = filtered.map((log) => {
      const { srcPort, dstPort } = parsePorts(log);

      return {
        Time: log.time || "-",
        "Attack Type": log.attackType || "-",
        "Source IP": log.source || "-",
        "Source Port": srcPort || "-",
        "Destination IP": (log.destination || "-").split(":")[0],
        "Destination Port": dstPort || "-",
      }
    })

    const csvConfig = mkConfig({
      filename: `IDS_Logs_${new Date().toISOString().slice(0, 10)}`,
      fieldSeparator: ",",
      decimalSeparator: ".",
      useKeysAsHeaders: true,
    });

    const csv = generateCsv(csvConfig)(cleanLogs);
    download(csvConfig)(csv);

    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-[#202C38]/[0.48]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md w-[420px] px-6 py-5 text-[--color-text]">
          <h2 className="text-xl font-semibold mb-4">Export</h2>
          <hr className="border-[#E5E5E5] border-1 mb-4" />

          {/* Export format */}
          <div className="flex items-center gap-6 mb-4">
            <label className="flex items-center gap-1 text-sm">
              <input
                type="radio"
                name="format"
                value="csv"
                checked={format === "csv"}
                onChange={() => setFormat("csv")}
              />
              CSV
            </label>
            <label className="flex items-center gap-1 text-sm text-gray-400">
              <input type="radio" disabled /> XLSX (not yet available)
            </label>
            <div className="ml-auto">
              <select
                className="text-sm border rounded px-2 py-1 shadow-sm border-[--color-outline]"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Logs</option>
                <option value="benign">Benign</option>
                <option value="malicious">Malicious</option>
              </select>
            </div>
          </div>

          {/* Date pickers */}
          <div className="space-y-3 mb-6">
            <div>
              <label className="text-sm block mb-1">Start Date</label>
              <DatePicker
                selected={startDate}
                onChange={setStartDate}
                dateFormat="dd/MM/yyyy"
                placeholderText="DD/MM/YYYY"
                className="w-full border rounded px-3 py-2 text-sm border-[#C6C6C6]"
              />
            </div>
            <div>
              <label className="text-sm block mb-1">End Date</label>
              <DatePicker
                selected={endDate}
                onChange={setEndDate}
                dateFormat="dd/MM/yyyy"
                placeholderText="DD/MM/YYYY"
                className="w-full border rounded px-3 py-2 text-sm border-[#C6C6C6]"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="text-center">
            <button
              className="bg-[#3E30D9] text-white text-sm font-semibold px-6 py-1.5 rounded shadow-md hover:brightness-110"
              onClick={handleExport}
            >
              Export
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExportModal;