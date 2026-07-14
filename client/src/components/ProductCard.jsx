import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`}>
        <div className="thumb">{product.name.charAt(0)}</div>
        <h3>{product.name}</h3>
      </Link>
      <span className="price">₹{product.price}</span>
      <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>{product.category}</span>
    </div>
  );
}
