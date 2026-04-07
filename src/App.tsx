import React from "react";
import { Routes, Route } from "react-router-dom";
import Products from "./Products";
import ProductDetail from "./ProductDetail";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  );
};

export default App;