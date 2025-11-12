import React from "react";

const products = [
  { id: 1, name: "Men's Jacket", price: 1999, image: "https://via.placeholder.com/200x250?text=Jacket" },
  { id: 2, name: "Women’s Kurti", price: 899, image: "https://via.placeholder.com/200x250?text=Kurti" },
  { id: 3, name: "Denim Jeans", price: 1299, image: "https://via.placeholder.com/200x250?text=Jeans" },
  { id: 4, name: "Sneakers", price: 2499, image: "https://via.placeholder.com/200x250?text=Sneakers" },
  { id: 5, name: "Casual Shirt", price: 999, image: "https://via.placeholder.com/200x250?text=Shirt" },
];

export default function ProductList({ addToCart }) {
  return (
    <div className="products">
      {products.map((item) => (
        <div key={item.id} className="product-card">
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
