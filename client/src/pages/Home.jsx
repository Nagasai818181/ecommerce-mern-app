import { useEffect, useState } from "react";
import api from "../api/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (search = "") => {
    setLoading(true);
    try {
      const { data } = await api.get("/products", { params: { keyword: search } });
      setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(keyword);
  };

  return (
    <div className="container">
      <div className="hero">
        <h1>Everything you need, one cart away</h1>
        <p>Browse the catalog, add to cart, and check out in a few clicks.</p>
      </div>

      <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, maxWidth: 420, margin: "0 auto 24px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ flex: 1, padding: "10px 12px", border: "1px solid var(--color-line)", borderRadius: 6 }}
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
