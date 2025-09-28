import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import AIRecommendations from "./components/AIRecommendations";
import ShoppingCart from "./components/ShoppingCart";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Recommendations from "./pages/Recommendations";
import Products from "./pages/Products";
import Analytics from "./pages/Analytics";
import Orders from "./pages/Orders";

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/" element={
            <>
              <Header />
              <HeroSection />
              <StatsSection />
              <AIRecommendations />
            </>
          } />
          <Route path="/cart" element={
            <ProtectedRoute>
              <Header />
              <ShoppingCart />
            </ProtectedRoute>
          } />
          <Route path="/recommendations" element={
            <ProtectedRoute>
              <Header />
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/products" element={
            <ProtectedRoute>
              <Header />
              <Products />
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute>
              <Header />
              <Analytics />
            </ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute>
              <Header />
              <Orders />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
