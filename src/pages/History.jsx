// src/pages/History.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import HistoryTable from "../components/HistoryTable";
import { set } from "date-fns";

const History = () => {
  const [data, setData] = useState([])
  const [currentPage, setCurrentPage] = useState(1);
  const [range, setRange] = useState("24h");
  const [customRange, setCustomRange] = useState({ start: null, end: null });
  const logsPerPage = 15;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3001/alerts");
        setData(res.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 60000); // Fetch data every minute
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const now = Date.now();
  const filterLogs = data.filter((log) => {
    const logTime = Date.parse(log.time);

    if (range === "24h") return logTime >= now - 24 * 60 * 60 * 1000;
    if (range === "7d") return logTime >= now - 7 * 24 * 60 * 60 * 1000;
    if (range === "30d") return logTime >= now - 30 * 24 * 60 * 60 * 1000;
    if (range === "3m") return logTime >= now - 3 * 30 * 24 * 60 * 60 * 1000;
    if (range === "6m") return logTime >= now - 6 * 30 * 24 * 60 * 60 * 1000;

    if (range === "custom" && customRange.start && customRange.end) {
      return (
        logTime >= customRange.start.getTime() &&
        logTime <= customRange.end.getTime()
      );
    }

    return true;
  });

  const paginatedLogs = filterLogs.slice(
    (currentPage - 1) * logsPerPage,
    currentPage * logsPerPage
  );

  const totalPages = Math.ceil(filterLogs.length / logsPerPage);

  return (
    <div className="bg-[var(--color-background)] min-h-screen">

      <div className="px-4 md:px-8 py-6">
        <div className="bg-white rounded-lg p-4 shadow border border-[var(--color-outline)]">
          <HistoryTable logs={paginatedLogs} range={range} setRange={setRange} customRange={customRange} setCustomRange={setCustomRange}/>
          <div className="mt-4 flex justify-center items-center gap-4 text-sm font-semibold">
            <button
              disabled={currentPage === 1}
              className={`px-2 py-1 rounded ${
                currentPage === 1
                  ? "text-gray-400"
                  : "text-blue-600 hover:underline"
              }`}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            >
              {"<"}
            </button>
            Page {currentPage} / {totalPages}
            <button
              disabled={currentPage === totalPages}
              className={`px-2 py-1 rounded ${
                currentPage === totalPages
                  ? "text-gray-400"
                  : "text-blue-600 hover:underline"
              }`}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            >
              {">"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;