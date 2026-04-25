import React, { useState } from "react";
import { useParams } from "react-router-dom";
import bag2 from "../assets/bag2.jpg";
 import bag3 from "../assets/bag3.jpg";
 import flower1 from "../assets/flower1.jpg";
 import flower3 from "../assets/flower3.jpg";

 import flower2 from "../assets/flower2.jpg";

 import top4 from "../assets/top4.jpg";
 import top from "../assets/top.jpg";
 import toy2 from "../assets/toy2.jpg";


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


function ProductDetail() {
  const { id } = useParams();
  const [qty, setQty] = useState(1);

  const product = data.find((item) => item.id === Number(id));

  if (!product) {
    return <h1 className="text-center mt-10">Product not found</h1>;
  }

  return (
  <div className="min-h-screen bg-[#FAF6F0] px-3 md:px-6 py-6">

    {/* MAIN CARD */}
    <div className="max-w-sm mx-auto md:max-w-5xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.08)] overflow-hidden md:grid md:grid-cols-2">

     {/* IMAGE SIDE */}
<div className="bg-[#F3EDE4] p-6 md:p-10 flex flex-col items-center justify-center gap-3">

  {/* badge (NOW FLOW BASED — not floating) */}
  <span className="self-start md:self-start bg-white/90 text-[#B08D6A] text-[10px] md:text-xs px-3 py-1 rounded-full shadow-sm">
    ✦ Handmade
  </span>

  {/* image frame */}
  <div className="flex items-center justify-center w-full">
    <img
      src={product.image}
      alt={product.title}
      className="h-40 md:h-80 object-contain drop-shadow-md hover:scale-105 transition duration-500"
    />
  </div>

</div>

      {/* CONTENT SIDE */}
      <div className="p-5 md:p-10 flex flex-col justify-between">

        {/* TEXT */}
        <div>

          <p className="text-[10px] md:text-xs text-[#B08D6A] font-semibold tracking-[0.2em] uppercase">
            {product.category}
          </p>

          <h1 className="mt-2 text-xl md:text-3xl font-semibold text-[#343030] leading-tight">
            {product.title}
          </h1>

          <p className="mt-3 text-2xl md:text-3xl font-bold text-[#1C1C1C]">
            ₹{product.price}
          </p>

          <p className="mt-4 text-sm md:text-base text-gray-500 leading-relaxed">
            {product.description}
          </p>

          {/* divider */}
          <div className="h-[1px] bg-[#E8E0D6] my-5"></div>

        </div>

        {/* CTA */}
        <div>

          {/* perks */}
          <div className="flex gap-4 text-[18px] text-gray-600 mb-4">
            <span>🚚 Free delivery</span>
            <span>↩ Easy return</span>
          </div>

          {/* BUTTON */}
         <a
  href={`https://wa.me/911234567890?text=${encodeURIComponent(
    `Hi 👋 I want to order:\nProduct: ${product.title}\nPrice: ₹${product.price}`
  )}`}
  target="_blank"
  rel="noreferrer"
  className="block text-center bg-[#B08D6A] text-white py-3 rounded-xl text-sm font-medium shadow-md hover:shadow-lg hover:scale-[1.01] transition"
>
  Buy on WhatsApp
</a>
        </div>

      </div>

    </div>
  </div>
);
}

export default ProductDetail;