import React from "react";
import Sidebar from "./Sidebar";

const Navbar = ({ onBurgerClick }) => {
  return (
    <>
    <nav
      className="top-0 left-0 w-full z-50 flex items-center px-4 py-2 border-b-2 bg-[var(--color-surface)] border-[var(--color-outline)]">
      {/* Hamburger menu */}
      <button 
        className="mr-4 text-[var(--color-text)] hover:opacity-80"
        onClick={() => {onBurgerClick()}}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Label IDS */}
      <span
        className="text-sm font-medium px-4 py-1"
        style={{
          backgroundColor: 'rgba(81, 178, 6, 0.41)',
          color: 'var(--color-text)',
          clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
        }}
      >
        Intrusion Detection
      </span>
    </nav>
    </>
  );
};

export default Navbar;