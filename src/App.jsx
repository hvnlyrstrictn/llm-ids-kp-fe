import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ExportModal from "./components/ExportModal";

function App() {
  /**
   * State to manage sidebar visibility and export modal visibility.
   */
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
      const res = await axios.get("http://localhost:3001/alerts");
      console.log("Fetched data:", res.data);
      setData(res.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="bg-background min-h-screen">
      <Navbar onBurgerClick={() => setSidebarOpen(true)} />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onExportClick={() => {
          setSidebarOpen(false);
          setExportModalOpen(true);
        }}
      />

      <ExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        logs={data}
      />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </div>
  );
}

export default App;