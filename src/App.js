import { useEffect, useState } from "react";
import API from "./api";

export default function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/books").then((res) => setBooks(res.data));
    API.get("/orders/all").then((res) => setOrders(res.data));
  }, []);

  const deleteBook = async (id) => {
    await API.delete(`/books/${id}`);
    setBooks(books.filter((b) => b._id !== id));
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>Books</h3>
      {books.map((b) => (
        <div key={b._id}>
          {b.title} - ${b.price}
          <button onClick={() => deleteBook(b._id)}>Delete</button>
        </div>
      ))}
      <h3>Orders</h3>
      {orders.map((o) => (
        <div key={o._id}>
          {o.user?.email} - ${o.totalPrice} - {o.status}
        </div>
      ))}
    </div>
  );
}
