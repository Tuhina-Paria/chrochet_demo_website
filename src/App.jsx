import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import ProductCard from "./components/ProductCard";

const App = () => {
  return (
    <BrowserRouter>

      {/* ✅ Navbar always visible */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        {/* <Route path="/explore" element={<Explore />} /> */}
        <Route path="/product/:id" element={<ProductDetail />} />

        {/* ❌ Remove this unless testing */}
        {/* <Route path="/productcard" element={<ProductCard />} /> */}
      </Routes>

    </BrowserRouter>
  );
};

export default App;