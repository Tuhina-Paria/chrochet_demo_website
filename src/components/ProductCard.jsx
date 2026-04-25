import React from "react";

function ProductCard({ item }) {
  return (
    <div className="bg-white rounded-xl p-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300">

      {/* IMAGE */}
      <div className="w-full h-24 overflow-hidden rounded-lg relative">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition duration-300 hover:scale-105"
        />

        {/* subtle overlay */}
        <div className="absolute inset-0 bg-black/0 hover:bg-black/5 transition"></div>
      </div>

      {/* CONTENT */}
      <div className="mt-2">

        <h3 className="text-xs font-medium text-gray-800 leading-tight line-clamp-2">
          {item.title}
        </h3>

        {/* PRICE + BUTTON */}
        <div className="flex items-center justify-between mt-2">

          <p className="text-sm font-semibold text-gray-900">
            ₹{item.price}
          </p>

          <a
            href={`https://wa.me/91XXXXXXXXXX?text=Hi, I want to order ${item.title}`}
            target="_blank"
            rel="noreferrer"
            className="text-[10px] px-3 py-[3px] rounded-full border border-gray-300 hover:bg-black hover:text-white transition"
          >
            Order
          </a>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;