import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mock data for demonstration
  const mockProducts = [
    {
      product_id: "P001",
      name: "Neural Interface Headset VX-2000",
      category: "Electronics",
      brand: "Samsung Galaxy Tab A9+",
      price: "2499.99",
      image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/v/z/-original-imah28xpzzwz4fwg.jpeg?q=70"
    },
    {
      product_id: "P002",
      name: "Quantum Storage Matrix Q-Drive",
      category: "Storage",
      brand: "Sony WH-1000XM4",
      price: "8999.99",
      image: "https://rukminim2.flixcart.com/image/612/612/l1dwknk0/headphone/8/m/r/wh-1000xm4-sony-original-imagcywfzfwjmvbr.jpeg?q=70"
    },
    {
      product_id: "P003",
      name: "Cyber Security Shield Pro",
      category: "Security",
      brand: "Quantum Defense",
      price: "3299.99",
      image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/v/z/-original-imah28xpzzwz4fwg.jpeg?q=70"
    },
    {
      product_id: "P004",
      name: "AI Software Suite",
      category: "Software",
      brand: "Neural Networks Inc",
      price: "1999.99",
      image: "https://rukminim2.flixcart.com/image/612/612/l1dwknk0/headphone/8/m/r/wh-1000xm4-sony-original-imagcywfzfwjmvbr.jpeg?q=70"
    },
    {
      product_id: "P005",
      name: "Quantum Infrastructure Core",
      category: "Infrastructure",
      brand: "Tech Solutions",
      price: "4999.99",
      image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/v/z/-original-imah28xpzzwz4fwg.jpeg?q=70"
    },
    {
      product_id: "P006",
      name: "Neural Processing Unit",
      category: "Security",
      brand: "Advanced AI Systems",
      price: "7999.99",
      image: "https://rukminim2.flixcart.com/image/612/612/l1dwknk0/headphone/8/m/r/wh-1000xm4-sony-original-imagcywfzfwjmvbr.jpeg?q=70"
    }
  ];

  const categories = ["all", "Electronics", "Storage", "Security", "Software", "Infrastructure"];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="products-page">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Discover our comprehensive range of B2B solutions</h1>
        
        <div className="products-controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="category-filter">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.product_id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default Products;
