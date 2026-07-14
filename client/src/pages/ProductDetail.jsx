import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
  }, [id]);

  if (!product) return <div className="container"><p>Loading...</p></div>;

  const handleAdd = () => {
    addItem(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        <div className="thumb" style={{ height: 320, fontSize: "4rem" }}>
          {product.name.charAt(0)}
        </div>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)" }}>{product.name}</h1>
          <p className="price">₹{product.price}</p>
          <p>{product.description}</p>
          <p style={{ fontSize: "0.9rem", color: "#6b7280" }}>
            Category: {product.category} · Brand: {product.brand} · In stock: {product.stock}
          </p>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 16 }}>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              style={{ width: 70, padding: 8, border: "1px solid var(--color-line)", borderRadius: 6 }}
            />
            <button className="btn btn-accent" onClick={handleAdd} disabled={product.stock === 0}>
              {product.stock === 0 ? "Out of stock" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
