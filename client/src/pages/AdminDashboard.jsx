import { useEffect, useState } from "react";
import api from "../api/api";

const emptyForm = { name: "", description: "", price: "", category: "", stock: "" };

export default function AdminDashboard() {
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadProducts = () => api.get("/products", { params: { limit: 100 } }).then(({ data }) => setProducts(data.products));
  const loadOrders = () => api.get("/orders").then(({ data }) => setOrders(data));

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    if (editingId) {
      await api.put(`/products/${editingId}`, payload);
    } else {
      await api.post("/products", payload);
    }
    setForm(emptyForm);
    setEditingId(null);
    loadProducts();
  };

  const handleEdit = (p) => {
    setEditingId(p._id);
    setForm({ name: p.name, description: p.description, price: p.price, category: p.category, stock: p.stock });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  const handleStatusChange = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    loadOrders();
  };

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <h2>Admin Dashboard</h2>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <button className={`btn ${tab === "products" ? "btn-primary" : "btn-outline"}`} onClick={() => setTab("products")}>Products</button>
        <button className={`btn ${tab === "orders" ? "btn-primary" : "btn-outline"}`} onClick={() => setTab("orders")}>Orders</button>
      </div>

      {tab === "products" && (
        <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 32 }}>
          <form onSubmit={handleSubmit} className="summary-box" style={{ height: "fit-content" }}>
            <h3 style={{ marginTop: 0 }}>{editingId ? "Edit product" : "Add product"}</h3>
            <div className="field">
              <label>Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label>Description</label>
              <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="field">
              <label>Price (₹)</label>
              <input type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="field">
              <label>Category</label>
              <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </div>
            <div className="field">
              <label>Stock</label>
              <input type="number" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>
              {editingId ? "Update product" : "Add product"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline" style={{ width: "100%", marginTop: 8 }} onClick={() => { setForm(emptyForm); setEditingId(null); }}>
                Cancel edit
              </button>
            )}
          </form>

          <table>
            <thead>
              <tr><th>Name</th><th>Price</th><th>Stock</th><th>Category</th><th></th></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>{p.stock}</td>
                  <td>{p.category}</td>
                  <td style={{ display: "flex", gap: 8 }}>
                    <button className="btn btn-outline" onClick={() => handleEdit(p)}>Edit</button>
                    <button className="btn btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "orders" && (
        <table>
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Update</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{o._id.slice(-8)}</td>
                <td>{o.user?.name}</td>
                <td>₹{o.totalPrice}</td>
                <td><span className={`badge ${o.status}`}>{o.status}</span></td>
                <td>
                  <select value={o.status} onChange={(e) => handleStatusChange(o._id, e.target.value)}>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
