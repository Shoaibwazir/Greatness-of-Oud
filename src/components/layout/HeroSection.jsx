import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Discover Your Signature Scent</h1>
        <p>Luxury fragrances crafted for the discerning connoisseur</p>
        <Link to="/shop" className="btn-primary">Shop Now</Link>
      </div>
    </div>
  );
};

export default HeroSection;