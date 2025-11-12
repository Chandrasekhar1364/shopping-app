import React from "react";
import { ShoppingBag } from "lucide-react";

export default function Navbar({ cartCount, onNavigate }) {
  return (
    <div className="navbar">
      <h2 className="logo" onClick={() => onNavigate("home")}>FASHIONFY 🛍️</h2>
      <div className="nav-links">
        <button onClick={() => onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate("cart")}>
          <ShoppingBag size={18} /> Cart ({cartCount})
        </button>
      </div>
    </div>
  );
}
