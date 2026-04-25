import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#F3F2EE] px-4">

      {/* CARD */}
      <div className="max-w-md w-full mt-4 bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-sm hover:shadow-lg transition duration-300">

        {/* TAG */}
        <p className="text-[10px] text-gray-500 mb-3 tracking-wider text-center">
          HANDMADE CROCHET STORE
        </p>

        {/* HEADING */}
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 leading-snug text-center">
         Handmade Pieces for Everyday Joy 🧶
        </h1>

        {/* SUBTEXT */}
        <p className="text-xs text-gray-500 mt-3 text-center">
          Bags, flowers, clothing & more — crafted with love 💖
        </p>

        {/* BUTTON */}
        <div className="flex justify-center">
          <Link
            to="/shop"
            className="mt-5 bg-black text-white px-5 py-2 rounded-full text-xs hover:bg-gray-800 hover:scale-105 transition duration-300"
          >
            Shop Now
          </Link>
        </div>

        {/* EXTRA */}
        <p className="text-[10px] text-gray-400 mt-4 text-center">
          ✨ Handmade | Custom orders available
        </p>

      </div>

    </section>
  );
}

export default Home;