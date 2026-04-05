import React from "react";

const CartSidebar = ({ cart, isOpen, toggleCart, updateQuantity, removeFromCart }) => {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{
      position: "fixed",
      right: 0,
      top: 0,
      width: "300px",
      height: "100%",
      background: "#fff",
      borderLeft: "1px solid #ccc",
      padding: "10px"
    }}>
      <button onClick={toggleCart}>Close</button>

      <h3>Cart</h3>

      {cart.map(item => (
        <div key={item.id}>
          <p>{item.name}</p>
          <p>${item.price}</p>
          <p>Qty: {item.quantity}</p>

          <button onClick={() => updateQuantity(item.id, -1)}>-</button>
          <button onClick={() => updateQuantity(item.id, 1)}>+</button>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h4>Total: ${total}</h4>
    </div>
  );
};

export default CartSidebar;