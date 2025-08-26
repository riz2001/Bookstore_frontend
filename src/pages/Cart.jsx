import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart") || "[]"));
  const navigate = useNavigate();

  const checkout = async () => {
    try {
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const items = cart.map((item) => ({ book: item._id, qty: item.qty }));
      await API.post("/orders", { items, totalPrice: total });
      localStorage.removeItem("cart");
      setCart([]);
      alert("Order placed!");
      navigate("/orders");
    } catch (err) {
      alert("Checkout failed");
    }
  };

  return (
    <div>
      <h2>Cart</h2>
      {cart.map((c, i) => (
        <div key={i}>
          {c.title} - {c.qty} x ${c.price}
        </div>
      ))}
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}
