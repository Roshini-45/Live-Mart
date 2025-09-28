import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Recommendations = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/recommend/collab/R1")
      .then((res) => res.json())
      .then((data) => setProducts(data.recommendations || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Recommended Products</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard key={product.product_id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
