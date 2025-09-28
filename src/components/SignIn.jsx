import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const SignIn = () => {
  const [selectedRole, setSelectedRole] = useState("retailer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const { signIn } = useAuth();
  const navigate = useNavigate();

  const roles = [
    {
      id: "retailer",
      title: "Retailer",
      description: "Access personalized recommendations and browse products.",
      icon: "👥"
    },
    {
      id: "distributor", 
      title: "Distributor",
      description: "Manage inventory and view sales analytics.",
      icon: "🏢"
    },
    {
      id: "admin",
      title: "Admin", 
      description: "Full platform access and user management.",
      icon: "🛡️"
    }
  ];

  const handleSignIn = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setErrors({ submit: "Please fill in all fields" });
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const result = await signIn(email, password, selectedRole);
      
      if (result.success) {
        navigate('/');
      } else {
        setErrors({ submit: result.error });
      }
    } catch (error) {
      setErrors({ submit: "Sign in failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signin-page">
      <div className="signin-container">
        <div className="signin-left">
          <div className="welcome-content">
            <div className="logo-section">
              <span className="logo-icon">⚡</span>
              <span className="logo-text">Qwipo</span>
            </div>
            <h1 className="welcome-title">
              Welcome to the <span className="gradient-text">Future</span> of B2B Commerce
            </h1>
            <p className="welcome-description">
              AI-powered personalized recommendations. Revolutionary product discovery. 
              Seamless business transactions.
            </p>
            <div className="features">
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <span>99.2% AI Accuracy</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🛡️</span>
                <span>Enterprise Security</span>
              </div>
            </div>
          </div>
        </div>

        <div className="signin-right">
          <div className="signin-form-container">
            <div className="form-header">
              <h2 className="form-title">Sign In</h2>
              <p className="form-subtitle">Access your personalized dashboard</p>
            </div>

            <div className="role-selection">
              <h3 className="role-title">Select your role</h3>
              <div className="role-options">
                {roles.map((role) => (
                  <div
                    key={role.id}
                    className={`role-option ${selectedRole === role.id ? 'selected' : ''}`}
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <span className="role-icon">{role.icon}</span>
                    <div className="role-info">
                      <div className="role-name">{role.title}</div>
                      <div className="role-description">{role.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form className="signin-form" onSubmit={handleSignIn}>
              <div className="input-group">
                <label>Email Address</label>
                <div className="input-container">
                  <span className="input-icon">✉️</span>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Password</label>
                <div className="input-container">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot password?</a>
              </div>

              {errors.submit && (
                <div className="error-message">
                  {errors.submit}
                </div>
              )}

              <button 
                type="submit" 
                className="signin-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
                <span className="btn-arrow">→</span>
              </button>

              <div className="signup-link">
                Don't have an account? <Link to="/signup">Sign up here</Link>
              </div>

              <div className="demo-credentials">
                Demo credentials: admin@qwipo.ai / demo123
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
