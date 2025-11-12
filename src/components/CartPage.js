import React, { useState } from "react";

export default function CartPage({ cart, removeFromCart, onCheckout }) {
  const [discount, setDiscount] = useState(0);
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = total - (total * discount) / 100;

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty 😔</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div className="cart-item" key={i}>
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
                <button onClick={() => removeFromCart(i)}>Remove</button>
              </div>
            </div>
          ))}
          <div className="cart-summary">
            <label>Discount (%): </label>
            <input type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
            <h3>Total: ₹{discountedTotal.toFixed(2)}</h3>
            <button onClick={onCheckout}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}
