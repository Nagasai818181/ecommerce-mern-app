import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, itemsPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ street: "", city: "", state: "", zip: "", country: "India" });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  const shippingPrice = itemsPrice > 500 ? 0 : 49;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    setError("");
    try {
      const orderItems = items.map((i) => ({ product: i.product, quantity: i.quantity }));
      await api.post("/orders", { items: orderItems, shippingAddress: address, paymentMethod });
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 32, display: "grid", gridTemplateColumns: "1fr 320px", gap: 40 }}>
      <form onSubmit={handlePlaceOrder}>
        <h2>Shipping details</h2>
        <div className="field">
          <label>Street</label>
          <input required value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} />
        </div>
        <div className="field">
          <label>City</label>
          <input required value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
        </div>
        <div className="field">
          <label>State</label>
          <input required value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
        </div>
        <div className="field">
          <label>ZIP</label>
          <input required value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} />
        </div>
        <div className="field">
          <label>Payment method</label>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="COD">Cash on delivery</option>
            <option value="CARD">Card</option>
            <option value="UPI">UPI</option>
          </select>
        </div>
        {error && <p className="error-text">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={placing}>
          {placing ? "Placing order..." : "Place order"}
        </button>
      </form>

      <div className="summary-box" style={{ height: "fit-content" }}>
        <h3 style={{ marginTop: 0 }}>Order summary</h3>
        {items.map((i) => (
          <div key={i.product} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: 6 }}>
            <span>{i.name} × {i.quantity}</span>
            <span>₹{i.price * i.quantity}</span>
          </div>
        ))}
        <hr style={{ border: "none", borderTop: "1px solid var(--color-line)", margin: "12px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Shipping</span>
          <span>{shippingPrice === 0 ? "Free" : `₹${shippingPrice}`}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontWeight: 700 }}>
          <span>Total</span>
          <span>₹{itemsPrice + shippingPrice}</span>
        </div>
      </div>
    </div>
  );
}
