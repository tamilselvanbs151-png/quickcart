import React from "react";
import products from "../data/products";
import ProductList from "../components/ProductList";
import { useCart } from "../context/CartContext";

const HomePage = () => {
  const { addToCart } = useCart();

  return (
    <div>
      <h2>All Products</h2>
      <ProductList products={products} addToCart={addToCart} />
    </div>
  );
};

export default HomePage;