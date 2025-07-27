import React, { useState } from "react";
import { Home, FileDown, History, Settings } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = ({ open, onClose, onExportClick }) => {
  const menuItems = [
    { icon: <Home size={25} color="#3C4C5E" />, label: "Dashboard", link: "/" },
    { icon: <FileDown size={25} color="#3C4C5E" />, label: "Export", action: onExportClick },
    { icon: <History size={25} color="#3C4C5E" />, label: "History", link: "/history" },
    { icon: <Settings size={25} color="#3C4C5E" />, label: "Settings" },
  ];

  return (
    <>
      <div className={`fixed inset-0 z-40 bg-[#202C38]/[0.48] transition-opacity duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`} onClick={onClose} />

      <div className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-md transform transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="flex flex-col mt-4 space-y-2 px-4">
          {menuItems.map((item, index) =>
            item.link ? (
              <Link
                to={item.link}
                key={index}
                onClick={onClose}
                className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[#202C38]/[0.12] text-[#3C4C5E]"
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ) : (
              <div
                key={index}
                onClick={item.action}
                className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[#202C38]/[0.12] text-[#3C4C5E] cursor-pointer"
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;