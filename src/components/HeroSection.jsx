import React, { useState } from "react";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-icon">⭐</span>
          <span>AI-POWERED B2B PLATFORM</span>
        </div>
        
        <h1 className="hero-title">
          Discover Personalized Products with{" "}
          <span className="gradient-text">Qwipo</span>
        </h1>
        
        <p className="hero-description">
          Revolutionary B2B e-commerce powered by AI recommendations. 
          Find exactly what your business needs, when you need it.
        </p>
        
        <form className="hero-search" onSubmit={handleSearch}>
          <div className="search-input-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for products, categories, or solutions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <button type="submit" className="search-btn">
            Search →
          </button>
        </form>
        
        <div className="hero-actions">
          <button className="btn-primary">
            <span className="btn-icon">⭐</span>
            Get AI Recommendations
          </button>
          <button className="btn-secondary">
            Browse Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
