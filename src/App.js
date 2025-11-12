import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";
import Checkout from "./components/Checkout";
import "./styles.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  return (
    <div className="app">
      <Navbar cartCount={cart.length} onNavigate={setPage} />
      {page === "home" && <ProductList addToCart={addToCart} />}
      {page === "cart" && (
        <CartPage cart={cart} removeFromCart={removeFromCart} onCheckout={() => setPage("checkout")} />
      )}
      {page === "checkout" && <Checkout cart={cart} />}
    </div>
  );
}
