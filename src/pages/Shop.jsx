import React, { useState } from "react";
import { Link } from "react-router-dom";
 import bag2 from "../assets/bag2.jpg";
 import bag3 from "../assets/bag3.jpg";
 import flower1 from "../assets/flower1.jpg";
 import flower3 from "../assets/flower3.jpg";

 import flower2 from "../assets/flower2.jpg";

 import top4 from "../assets/top4.jpg";
 import top from "../assets/top.jpg";
 import toy2 from "../assets/toy2.jpg";





const categories = ["All", "Bags", "Toys", "Flowers", "Clothing"];

const data = [
  {
    id: 1,
    title: "Crochet Rose",
    price: 299,
    category: "Flowers",
    image: flower1,
  },
  {
    id: 2,
    title: "Wool Bag",
    price: 799,
    category: "Bags",
    image:bag2,
  },
  {
    id: 3,
    title: "Cute Teddy",
    price: 499,
    category: "Toys",
    image: toy2,
  },
  {
    id: 4,
    title: "Crochet Top",
    price: 999,
    category: "Clothing",
    image: top4,
  },
  {
    id: 5,
    title: "Handmade Sweater",
    price: 899,
    category: "Clothing",
    image: top,
  },
];

const Shop = () => {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? data
      : data.filter((item) => item.category === active);

return (
  <div className="min-h-screen bg-[#F8F6F2]">

    {/* HERO */}
    <div className="text-center pt-8 md:pt-10 pb-6 px-4">

      <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-[#1C1C1C]">
        Crafted pieces for{" "}
        <span className="text-[#B08968] relative">
          modern
          <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#B08968] opacity-40"></span>
        </span>
        <br />
        living
      </h1>

      <p className="mt-5 text-sm md:text-base text-gray-500 max-w-sm mx-auto leading-relaxed">
        Minimal, Aesthetic handmade products designed to bring warmth and elegance into your everyday life.
      </p>

      <div className="flex justify-center mt-6">
        <div className="w-12 md:w-16 h-[2px] bg-[#B08968] rounded-full opacity-70"></div>
      </div>

      <div className="mt-3 flex justify-center">
        <div className="w-1.5 h-1.5 bg-[#B08968] rounded-full animate-pulse opacity-60"></div>
      </div>

    </div>

    {/* CATEGORY BAR */}
    <div className="px-4">
      <div className="flex gap-2 overflow-x-auto py-2 justify-start md:justify-center">

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`whitespace-nowrap px-4 py-1.5 text-xs md:text-sm rounded-full transition-all duration-300 ${
              active === cat
                ? "bg-[#B08968] text-white shadow-md"
                : "bg-white text-gray-600 hover:bg-[#F3EDE7]"
            }`}
          >
            {cat}
          </button>
        ))}

      </div>
    </div>

    {/* GRID */}
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">

        {filtered.map((item) => (
          <Link
            to={`/product/${item.id}`}
            key={item.id}
            className="group"
          >
            <div className="bg-white rounded-xl overflow-hidden
              shadow-[0_6px_20px_rgba(0,0,0,0.05)]
              hover:shadow-[0_18px_50px_rgba(0,0,0,0.12)]
              transition-all duration-300 hover:-translate-y-1"
            >

              {/* IMAGE */}
              <div className="h-28 sm:h-36 md:h-44 bg-[#F3EDE7] flex items-center justify-center overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full object-contain group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-2 md:p-3 space-y-1">

                <p className="text-[9px] md:text-[10px] text-[#B08968] font-medium uppercase tracking-wider">
                  {item.category}
                </p>

                <h3 className="text-xs md:text-base font-medium text-[#1C1C1C] line-clamp-2">
                  {item.title}
                </h3>

                <div className="flex items-center justify-between pt-1">
                  <p className="text-xs md:text-sm font-semibold text-[#1C1C1C]">
                    ₹{item.price}
                  </p>

                  <span className="text-[10px] md:text-xs text-gray-400 group-hover:text-[#B08968] transition">
                    View →
                  </span>
                </div>

              </div>

            </div>
          </Link>
        ))}

      </div>
    </div>

  </div>
);
};

export default Shop;