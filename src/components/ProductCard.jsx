import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </div>
      <div className="product-info">
        <div className="product-category">{product.category.toUpperCase()}</div>
        <h3 className="product-name">{product.brand}</h3>
        <div className="price">₹{product.price}</div>
        <div className="product-actions">
          <button className="tech-btn">Brain-</button>
          <button className="tech-btn">5G Co</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
