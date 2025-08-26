import { useEffect, useState } from "react";
import API from "../api";

export default function Catalog() {
  const [books, setBooks] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    API.get("/books").then((res) => setBooks(res.data));
  }, []);

  const addToCart = (book) => {
    setCart([...cart, { ...book, qty: 1 }]);
    localStorage.setItem("cart", JSON.stringify([...cart, { ...book, qty: 1 }]));
  };

  return (
    <div>
      <h2>Book Catalog</h2>
      {books.map((b) => (
        <div key={b._id} style={{ border: "1px solid", margin: "10px", padding: "10px" }}>
          <h3>{b.title}</h3>
          <p>{b.author}</p>
          <p>${b.price}</p>
          <button onClick={() => addToCart(b)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
