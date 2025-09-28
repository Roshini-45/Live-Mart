import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
  const [retailerId, setRetailerId] = useState("");
  const [productId, setProductId] = useState("");
  const [collabResults, setCollabResults] = useState([]);
  const [contentResults, setContentResults] = useState([]);
  const [loadingCollab, setLoadingCollab] = useState(false);
  const [loadingContent, setLoadingContent] = useState(false);
  const [errorCollab, setErrorCollab] = useState("");
  const [errorContent, setErrorContent] = useState("");

  const API_BASE = "http://127.0.0.1:8000"; // FastAPI backend

  useEffect(() => {
    if (!retailerId) {
      setCollabResults([]);
      return;
    }
    const fetchCollab = async () => {
      setLoadingCollab(true);
      setErrorCollab("");
      try {
        const res = await fetch(`${API_BASE}/recommend/collab/${retailerId}`);
        if (!res.ok) throw new Error("Failed to fetch recommendations");
        const data = await res.json();
        setCollabResults(data.recommendations || []);
      } catch (err) {
        setErrorCollab(err.message);
        setCollabResults([]);
      } finally {
        setLoadingCollab(false);
      }
    };
    const timer = setTimeout(fetchCollab, 500);
    return () => clearTimeout(timer);
  }, [retailerId]);

  useEffect(() => {
    if (!productId) {
      setContentResults([]);
      return;
    }
    const fetchContent = async () => {
      setLoadingContent(true);
      setErrorContent("");
      try {
        const res = await fetch(`${API_BASE}/recommend/content/${productId}`);
        if (!res.ok) throw new Error("Failed to fetch recommendations");
        const data = await res.json();
        setContentResults(data.recommendations || []);
      } catch (err) {
        setErrorContent(err.message);
        setContentResults([]);
      } finally {
        setLoadingContent(false);
      }
    };
    const timer = setTimeout(fetchContent, 500);
    return () => clearTimeout(timer);
  }, [productId]);

  return (
    <div className="main-container">
      <h1>Qwipo Product Recommender</h1>
      
      <div className="section">
        <h2>🤝 Collaborative Filtering</h2>
        <p style={{ color: '#718096', marginBottom: '1.5rem', fontSize: '1rem' }}>
          Get personalized recommendations based on similar retailers' preferences
        </p>
        <div className="input-container">
          <input
            type="text"
            placeholder="Enter Retailer ID (e.g., R001, R002)"
            value={retailerId}
            onChange={(e) => setRetailerId(e.target.value)}
          />
        </div>
        
        {loadingCollab && <div className="loading">Finding similar retailers...</div>}
        {errorCollab && <div className="error">{errorCollab}</div>}
        
        {collabResults.length > 0 && (
          <div className="results-section">
            <h3 style={{ color: '#4a5568', marginBottom: '1rem', fontSize: '1.2rem' }}>
              Recommended Products ({collabResults.length})
            </h3>
            <div className="results-grid">
              {collabResults.map((product) => (
                <ProductCard key={product.product_id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="section">
        <h2>🎯 Content-Based Filtering</h2>
        <p style={{ color: '#718096', marginBottom: '1.5rem', fontSize: '1rem' }}>
          Discover products similar to the one you're interested in
        </p>
        <div className="input-container">
          <input
            type="text"
            placeholder="Enter Product ID (e.g., P001, P002)"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
          />
        </div>
        
        {loadingContent && <div className="loading">Finding similar products...</div>}
        {errorContent && <div className="error">{errorContent}</div>}
        
        {contentResults.length > 0 && (
          <div className="results-section">
            <h3 style={{ color: '#4a5568', marginBottom: '1rem', fontSize: '1.2rem' }}>
              Similar Products ({contentResults.length})
            </h3>
            <div className="results-grid">
              {contentResults.map((product) => (
                <ProductCard key={product.product_id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
