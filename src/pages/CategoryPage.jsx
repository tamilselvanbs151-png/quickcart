import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import ProductList from "../components/ProductList";
import { useCart } from "../context/CartContext";

const CategoryPage = () => {
  const { name } = useParams();
  const { addToCart } = useCart();

  const filtered = products.filter(p => p.category === name);

  return (
    <div>
      <h2>{name} Products</h2>
      <ProductList products={filtered} addToCart={addToCart} />
    </div>
  );
};

export default CategoryPage;