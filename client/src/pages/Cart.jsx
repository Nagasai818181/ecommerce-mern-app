import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { items, updateQuantity, removeItem, itemsPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) return navigate("/login");
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="container" style={{ paddingTop: 32 }}>
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn btn-primary">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <h2>Your Cart</h2>
      {items.map((item) => (
        <div className="cart-row" key={item.product}>
          <div>
            <strong>{item.name}</strong>
            <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>₹{item.price} each</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.product, Math.max(1, Number(e.target.value)))}
              style={{ width: 60, padding: 6, border: "1px solid var(--color-line)", borderRadius: 6 }}
            />
            <span className="price">₹{item.price * item.quantity}</span>
            <button className="btn btn-outline" onClick={() => removeItem(item.product)}>Remove</button>
          </div>
        </div>
      ))}

      <div className="summary-box" style={{ maxWidth: 320, marginLeft: "auto", marginTop: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span>Subtotal</span>
          <strong>₹{itemsPrice}</strong>
        </div>
        <button className="btn btn-primary" style={{ width: "100%" }} onClick={handleCheckout}>
          Proceed to checkout
        </button>
      </div>
    </div>
  );
}
