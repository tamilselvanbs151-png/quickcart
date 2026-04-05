import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px",
      borderBottom: "1px solid #ccc"
    }}>
      
      {/* Left Navigation */}
      <div>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/category/Electronics" style={{ marginRight: "10px" }}>
          Electronics
        </Link>
        <Link to="/category/Fashion">
          Fashion
        </Link>
      </div>

      {/* Right Cart */}
      <div>
        <Link to="/cart">
          Cart ({cartCount})
        </Link>
      </div>

    </header>
  );
};

export default Header;