import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Checkout({ cart }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [discount, setDiscount] = useState(10); // 10% default discount

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = total - (total * discount) / 100;

  const handleOrder = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email!");
      return;
    }

    const templateParams = {
      to_email: email,
      message: `Thank you for shopping with FASHIONFY 🛍️!
You purchased ${cart.length} items worth ₹${discountedTotal.toFixed(2)} after ${discount}% discount.
Your order will be delivered soon!`,
    };

    // ⚠️ Replace the following IDs with your real EmailJS credentials
    emailjs
      .send(
        "service_abc123",   // ✅ your EmailJS service ID
        "template_xyz456",  // ✅ your EmailJS template ID
        templateParams,
        "d3FdsK98xZ_A7"     // ✅ your EmailJS public key
      )
      .then(
        (response) => {
          console.log("Email sent successfully!", response);
          setStatus("✅ Order placed! Confirmation sent to your email.");
        },
        (error) => {
          console.error("EmailJS Error Details:", error);
          setStatus("❌ Failed to send email. Please check your EmailJS setup.");
        }
      );
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <p>You have {cart.length} items in your cart.</p>
      <h3>Total after {discount}% discount: ₹{discountedTotal.toFixed(2)}</h3>

      <form onSubmit={handleOrder}>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <button type="submit">Place Order</button>
      </form>

      {status && <p style={{ marginTop: "15px", color: "#2563eb" }}>{status}</p>}
    </div>
  );
}
