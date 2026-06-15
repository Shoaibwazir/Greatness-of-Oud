import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages component imports
import HomePage from './components/pages/HomePage';
import ShopPage from './components/pages/ShopPage';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import ProductDetailPage from './components/pages/ProductDetailPage';
import CartPage from './components/pages/CartPage';
import CheckoutPage from './components/pages/CheckoutPage';
import BlogPage from './components/pages/BlogPage';
import Login from './components/pages/Login';
import Register from './components/pages/Register';

// Common components
import Navbar from './components/common/Navbar'; 
import Footer from './components/common/Footer';
import CartSidebar from './components/cart/CartSidebar';

// Admin components
import AdminDashboard from './components/pages/Admin/AdminDashboard';
import AdminRoute from './components/pages/Admin/AdminRoute'; // Protected route wrapper

import './App.css';

function App() {
  // You can add authentication check here
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const isAdmin = localStorage.getItem('userRole') === 'admin';

  return (
    <Router>
      <div className="app">
        <Routes>
          {/* Admin Routes - No Navbar/Footer */}
          <Route 
            path="/admin/*" 
            element={
              <AdminRoute isAuthenticated={isAuthenticated} isAdmin={isAdmin}>
                <div className="admin-app">
                  <Routes>
                    <Route path="/" element={<AdminDashboard />} />
                    <Route path="/dashboard" element={<AdminDashboard />} />
                    <Route path="/products" element={<AdminDashboard initialTab="products" />} />
                    <Route path="/orders" element={<AdminDashboard initialTab="orders" />} />
                    <Route path="/customers" element={<AdminDashboard initialTab="users" />} />
                    <Route path="/settings" element={<AdminDashboard initialTab="settings" />} />
                  </Routes>
                </div>
              </AdminRoute>
            } 
          />
          
          {/* Public Routes with Navbar and Footer */}
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <CartSidebar />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/shop" element={<ShopPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/product/:id" element={<ProductDetailPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                </Routes>
                <Footer />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;