import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import AlertTable from "../components/AlertTable";
import StatusPieChart from "../components/PieChart";
import Events from "../components/Events";

const Dashboard = () => {
  const [data, setData] = useState([]);
  const prevMaliciousCount = useRef(0);
  const alertSound = useRef(new Audio("/beep.mp3"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3001/alerts");
        setData(res.data);
      } catch (error) {
        console.error("Error fetching alerts:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const maliciousCount = data.filter((d) => d.status === "malicious").length;

    if (maliciousCount > prevMaliciousCount.current) {
      alertSound.current.play().catch(() => {
        console.warn("Autoplay failed, user interaction required");
      });
    }

    prevMaliciousCount.current = maliciousCount;
  }, [data])

  return (
    <div className="bg-[var(--color-background)] min-h-screen">
      <div className="mt-10 px-4 md:px-8 space-y-6">
        {/* ⬆️ Top grid section: 3 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <StatusPieChart data={data} className="mt-4" />  {/* ✅ kirim data */}
          <Events data={data} />                            {/* ✅ kirim data */}
        </div>

        {/* ⬇️ Table stays full width but matches padding */}
        <AlertTable data={data} />                          {/* ✅ kirim data */}
      </div>
    </div>
  );
};

export default Dashboard;