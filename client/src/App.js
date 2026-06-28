import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "" });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const fetchItems = async () => {
    try {
      const res = await axios.get(API);
      setItems(res.data.data);
    } catch (err) {
      setMsg("❌ Failed to fetch items");
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, form);
        setMsg("✅ Item updated!");
        setEditId(null);
      } else {
        await axios.post(API, form);
        setMsg("✅ Item added!");
      }
      setForm({ name: "", description: "", price: "" });
      fetchItems();
    } catch (err) {
      setMsg("❌ Error: " + err.response?.data?.message);
    }
    setLoading(false);
    setTimeout(() => setMsg(""), 3000);
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setForm({ name: item.name, description: item.description, price: item.price });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      setMsg("🗑️ Item deleted!");
      fetchItems();
    } catch {
      setMsg("❌ Delete failed");
    }
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div className="app">
      <header>
        <h1>🐳 Docker Fullstack App</h1>
        <p>Node.js + React + MongoDB + Docker Compose</p>
      </header>

      <main>
        {/* Form */}
        <section className="card form-card">
          <h2>{editId ? "✏️ Edit Item" : "➕ Add New Item"}</h2>
          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Item Name *"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
            />
            <input
              name="price"
              type="number"
              placeholder="Price (₹)"
              value={form.price}
              onChange={handleChange}
            />
            <div className="btn-row">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "Saving..." : editId ? "Update Item" : "Add Item"}
              </button>
              {editId && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => { setEditId(null); setForm({ name: "", description: "", price: "" }); }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
          {msg && <p className="msg">{msg}</p>}
        </section>

        {/* Items List */}
        <section className="card list-card">
          <h2>📦 Items ({items.length})</h2>
          {items.length === 0 ? (
            <p className="empty">No items yet. Add one above!</p>
          ) : (
            <div className="item-list">
              {items.map((item) => (
                <div className="item" key={item._id}>
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p>{item.description || "No description"}</p>
                    <span className="price">₹{item.price}</span>
                  </div>
                  <div className="item-actions">
                    <button className="btn-edit" onClick={() => handleEdit(item)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(item._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
