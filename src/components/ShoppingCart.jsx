import React, { useState } from "react";

const ShoppingCart = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Samsung Galaxy Tab A9+",
      category: "Electronics",
      tags: ["Android Tablet", "10.4 inch Display"],
      price: 2499.99,
      quantity: 2,
      image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/v/z/-original-imah28xpzzwz4fwg.jpeg?q=70"
    },
    {
      id: 2,
      name: "Sony WH-1000XM4",
      category: "Storage",
      tags: ["Noise Cancelling", "Wireless Headphones"],
      price: 8999.99,
      quantity: 1,
      image: "https://rukminim2.flixcart.com/image/612/612/l1dwknk0/headphone/8/m/r/wh-1000xm4-sony-original-imagcywfzfwjmvbr.jpeg?q=70"
    },
    {
      id: 3,
      name: "Samsung Galaxy S24",
      category: "Security",
      tags: ["5G Smartphone", "AI Features"],
      price: 3299.99,
      quantity: 1,
      image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/x/v/z/-original-imah28xpzzwz4fwg.jpeg?q=70"
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
      return;
    }
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: ''
  });

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: ''
  });

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 10000 ? 0 : 50;
  const total = subtotal + tax + shipping;

  const handleStepClick = (step) => {
    if (step <= currentStep + 1) {
      setCurrentStep(step);
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(3);
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(4);
  };

  const handleOrderConfirmation = () => {
    alert('Order placed successfully! You will receive a confirmation email shortly.');
    setCurrentStep(1);
    setCartItems([]);
  };

  return (
    <div className="shopping-cart">
      <div className="cart-header">
        <h1 className="cart-title">Shopping Cart</h1>
        <p className="cart-subtitle">Review your selected products and proceed to checkout</p>
        
        <div className="progress-steps">
          <div 
            className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}
            onClick={() => handleStepClick(1)}
          >
            <span className="step-icon">{currentStep > 1 ? '✓' : '🛒'}</span>
            <span>Cart Review</span>
          </div>
          <div 
            className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}
            onClick={() => handleStepClick(2)}
          >
            <span className="step-icon">{currentStep > 2 ? '✓' : '💳'}</span>
            <span>Payment</span>
          </div>
          <div 
            className={`step ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}`}
            onClick={() => handleStepClick(3)}
          >
            <span className="step-icon">{currentStep > 3 ? '✓' : '🚚'}</span>
            <span>Shipping</span>
          </div>
          <div 
            className={`step ${currentStep >= 4 ? 'active' : ''}`}
            onClick={() => handleStepClick(4)}
          >
            <span className="step-icon">✅</span>
            <span>Confirmation</span>
          </div>
        </div>
      </div>

      <div className="cart-content">
        {currentStep === 1 && (
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <div className="item-category">{item.category}</div>
                  <h3 className="item-name">{item.name}</h3>
                  <div className="item-tags">
                    {item.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="item-quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="item-price">
                  <div className="price-total">${(item.price * item.quantity).toFixed(2)}</div>
                  <div className="price-each">${item.price.toFixed(2)} each</div>
                </div>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}

        {currentStep === 2 && (
          <div className="payment-section">
            <div className="section-header">
              <h2>💳 Payment Information</h2>
              <p>Enter your payment details to continue</p>
            </div>
            <form className="payment-form" onSubmit={handlePaymentSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={paymentInfo.expiryDate}
                    onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={paymentInfo.cvv}
                    onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={paymentInfo.cardholderName}
                  onChange={(e) => setPaymentInfo({...paymentInfo, cardholderName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Billing Address</label>
                <input
                  type="text"
                  placeholder="123 Main St, City, State 12345"
                  value={paymentInfo.billingAddress}
                  onChange={(e) => setPaymentInfo({...paymentInfo, billingAddress: e.target.value})}
                  required
                />
              </div>
              <div className="payment-methods">
                <h3>Accepted Payment Methods</h3>
                <div className="payment-icons">
                  <span className="payment-icon">💳</span>
                  <span className="payment-icon">🏦</span>
                  <span className="payment-icon">📱</span>
                </div>
              </div>
              <button type="submit" className="btn-checkout">Continue to Shipping</button>
            </form>
          </div>
        )}

        {currentStep === 3 && (
          <div className="shipping-section">
            <div className="section-header">
              <h2>🚚 Shipping Information</h2>
              <p>Enter your shipping details for delivery</p>
            </div>
            <form className="shipping-form" onSubmit={handleShippingSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <input
                  type="text"
                  placeholder="123 Main Street"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    placeholder="New York"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    placeholder="NY"
                    value={shippingInfo.state}
                    onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input
                    type="text"
                    placeholder="10001"
                    value={shippingInfo.zipCode}
                    onChange={(e) => setShippingInfo({...shippingInfo, zipCode: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Country</label>
                <select
                  value={shippingInfo.country}
                  onChange={(e) => setShippingInfo({...shippingInfo, country: e.target.value})}
                  required
                >
                  <option value="">Select Country</option>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                </select>
              </div>
              <div className="shipping-options">
                <h3>Shipping Options</h3>
                <div className="shipping-option">
                  <input type="radio" name="shipping" value="standard" defaultChecked />
                  <label>Standard Shipping (5-7 business days) - FREE</label>
                </div>
                <div className="shipping-option">
                  <input type="radio" name="shipping" value="express" />
                  <label>Express Shipping (2-3 business days) - $15.99</label>
                </div>
                <div className="shipping-option">
                  <input type="radio" name="shipping" value="overnight" />
                  <label>Overnight Shipping (1 business day) - $29.99</label>
                </div>
              </div>
              <button type="submit" className="btn-checkout">Review Order</button>
            </form>
          </div>
        )}

        {currentStep === 4 && (
          <div className="confirmation-section">
            <div className="section-header">
              <h2>✅ Order Confirmation</h2>
              <p>Review your order details before placing</p>
            </div>
            <div className="order-review">
              <div className="review-section">
                <h3>📦 Order Items</h3>
                {cartItems.map((item) => (
                  <div key={item.id} className="review-item">
                    <img src={item.image} alt={item.name} />
                    <div className="review-details">
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="review-section">
                <h3>💳 Payment Method</h3>
                <div className="payment-review">
                  <p><strong>Card:</strong> **** **** **** {paymentInfo.cardNumber.slice(-4)}</p>
                  <p><strong>Expiry:</strong> {paymentInfo.expiryDate}</p>
                  <p><strong>Name:</strong> {paymentInfo.cardholderName}</p>
                </div>
              </div>
              
              <div className="review-section">
                <h3>🚚 Shipping Address</h3>
                <div className="shipping-review">
                  <p><strong>{shippingInfo.fullName}</strong></p>
                  <p>{shippingInfo.address}</p>
                  <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
                  <p>{shippingInfo.country}</p>
                  <p>Phone: {shippingInfo.phone}</p>
                </div>
              </div>
            </div>
            
            <div className="final-summary">
              <h3>💰 Final Total</h3>
              <div className="summary-breakdown">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="summary-row total-row">
                  <span><strong>Total</strong></span>
                  <span><strong>${total.toFixed(2)}</strong></span>
                </div>
              </div>
            </div>
            
            <div className="confirmation-actions">
              <button className="btn-checkout" onClick={handleOrderConfirmation}>
                🎉 Place Order
              </button>
              <button className="btn-continue" onClick={() => setCurrentStep(1)}>
                Back to Cart
              </button>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="order-summary">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className={shipping === 0 ? "free-shipping" : ""}>
                  {shipping === 0 ? (
                    <>
                      <span className="free-icon">🌿</span>
                      FREE
                    </>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              {shipping === 0 && (
                <div className="free-shipping-note">
                  Free shipping on orders over $10,000!
                </div>
              )}
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="total-amount">${total.toFixed(2)}</span>
            </div>
            <div className="summary-actions">
              <button className="btn-checkout" onClick={() => setCurrentStep(2)}>Proceed to Checkout</button>
              <button className="btn-continue">Continue Shopping</button>
            </div>
            <div className="security-note">
              <span className="security-icon">🛡️</span>
              <span>Secure 256-bit SSL encryption</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;
