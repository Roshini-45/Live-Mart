import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Header = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        {/* Logo and Search */}
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">Qwipo</span>
          </div>
          <div className="search-container">
            <button className="search-btn">
              <span className="search-icon">🔍</span>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="header-nav">
          <Link to="/" className="nav-link active">
            <span className="nav-icon">🏠</span>
            Dashboard
          </Link>
          <Link to="/products" className="nav-link">
            <span className="nav-icon">📦</span>
            Products
          </Link>
          <Link to="/recommendations" className="nav-link">
            <span className="nav-icon">🎯</span>
            Recommendations
          </Link>
          <Link to="/cart" className="nav-link">
            <span className="nav-icon">🛒</span>
            Cart
            <span className="cart-badge">1</span>
          </Link>
          <Link to="/orders" className="nav-link">
            <span className="nav-icon">📄</span>
            Orders
          </Link>
          <Link to="/analytics" className="nav-link">
            <span className="nav-icon">📊</span>
            Analytics
          </Link>
        </nav>

        {/* User Profile */}
        <div className="header-right">
          {user ? (
            <div className="user-profile" onClick={() => setIsProfileOpen(!isProfileOpen)}>
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-role">{user.role}</span>
              </div>
              <div className="user-avatar">
                <span className="avatar-icon">{user.avatar}</span>
                <span className="notification-badge">1</span>
              </div>
              {isProfileOpen && (
                <div className="profile-dropdown">
                  <div className="dropdown-item">
                    <span className="dropdown-icon">👤</span>
                    <span>Profile</span>
                  </div>
                  <div className="dropdown-item">
                    <span className="dropdown-icon">⚙️</span>
                    <span>Settings</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  <div className="dropdown-item" onClick={signOut}>
                    <span className="dropdown-icon">🚪</span>
                    <span>Sign Out</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/signin" className="auth-btn signin-btn">Sign In</Link>
              <Link to="/signup" className="auth-btn signup-btn">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
