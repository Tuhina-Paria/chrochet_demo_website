import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sticky top-0 z-50 bg-[#FAF6F0]/85 backdrop-blur-xl border-b border-[#E8E0D6]">

      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">

        {/* LOGO */}
        <h1 className="text-sm sm:text-base font-semibold tracking-tight text-[#1C1C1C] flex items-center gap-2">
          <span className="text-[#B08D6A]">🧶</span>
          Crochet Studio
        </h1>

        {/* NAV */}
        <div className="flex items-center gap-2">

          <Link
            to="/"
            className={`px-3 py-1 rounded-full text-xs sm:text-sm transition-all duration-200 active:scale-95
              ${isActive("/")
                ? "bg-[#B08D6A] text-white shadow-sm"
                : "text-gray-600 hover:bg-white/70 hover:text-[#1C1C1C]"
              }`}
          >
            Home
          </Link>

          <Link
            to="/shop"
            className={`px-3 py-1 rounded-full text-xs sm:text-sm transition-all duration-200 active:scale-95
              ${isActive("/shop")
                ? "bg-[#B08D6A] text-white shadow-sm"
                : "text-gray-600 hover:bg-white/70 hover:text-[#1C1C1C]"
              }`}
          >
            Shop
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Navbar;