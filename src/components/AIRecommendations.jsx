import React, { useState } from "react";
import ProductCard from "./ProductCard";

const AIRecommendations = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Mock data for demonstration
  const recommendations = [
    {
      product_id: "P001",
      name: "Neural Interface Headset VX-2000",
      category: "Electronics",
      brand: "NeuroTech",
      price: "2499.99",
      image: "https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=Neural+Headset"
    },
    {
      product_id: "P002", 
      name: "Quantum Storage Matrix Q-Drive",
      category: "Storage",
      brand: "QuantumCorp",
      price: "8999.99",
      image: "https://via.placeholder.com/200x200/7C3AED/FFFFFF?text=Quantum+Drive"
    },
    {
      product_id: "P003",
      name: "Biometric Security Scanner BS-Elite",
      category: "Security", 
      brand: "SecureTech",
      price: "3299.99",
      image: "https://via.placeholder.com/200x200/059669/FFFFFF?text=Security+Scanner"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % recommendations.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + recommendations.length) % recommendations.length);
  };

  return (
    <section className="ai-recommendations">
      <div className="recommendations-header">
        <div className="recommendations-title">
          <span className="title-icon">⭐</span>
          <span className="title-text">AI Recommendations</span>
        </div>
        <p className="recommendations-description">
          Personalized picks based on your preferences and business needs
        </p>
      </div>
      
      <div className="recommendations-content">
        <button className="carousel-btn prev" onClick={prevSlide}>
          ←
        </button>
        
        <div className="recommendations-grid">
          {recommendations.map((product) => (
            <ProductCard key={product.product_id} product={product} />
          ))}
        </div>
        
        <button className="carousel-btn next" onClick={nextSlide}>
          →
        </button>
      </div>
    </section>
  );
};

export default AIRecommendations;
