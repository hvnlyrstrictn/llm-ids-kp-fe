import React, { useState, useEffect } from "react";
import axios from "axios";
import { set } from "date-fns";

const AlertTable = ({ data }) => {
  
  return (
    <div className="px-4 md:px-8 py-6">
      <div className="overflow-x-auto bg-[var(--color-surface)] rounded-lg border border-[var(--color-outline)]">
        <table className="min-w-full text-sm text-left text-[var(--color-text)]">
          <thead className="border-b-2 border-[var(--color-outline)]">
            <tr>
              <th className="px-4 py-3 font-black">ID</th>
              <th className="px-4 py-3 font-black">Time</th>
              <th className="px-4 py-3 font-black">Attack Types</th>
              <th className="px-4 py-3 font-black">IP Source</th>
              <th className="px-4 py-3 font-black">IP Destination</th>
              <th className="px-4 py-3 font-black">Description</th>
            </tr>
          </thead>
          <tbody>
            {data.map((entry, index) => (
              <tr key={index} className="border-b-2 border-[var(--color-outline)]">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{entry.time}</td>
                <td
                  className={`px-4 py-3 font-black ${
                    entry.status === "benign"
                      ? "text-[var(--color-success)]"
                      : entry.status === "malicious"
                      ? "text-[var(--color-danger)]"
                      : entry.status === "noteworthy"
                      ? "text-[var(--color-warning)]"
                      : ""
                  }`}
                >
                  {entry.attackType}
                </td>
                <td className="px-4 py-3">{entry.source}</td>
                <td className="px-4 py-3">{entry.destination}</td>
                <td className="px-4 py-3">{entry.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlertTable;