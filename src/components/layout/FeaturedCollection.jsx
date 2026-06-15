import React from 'react';
import { Link } from 'react-router-dom';
import { mockProducts } from './../data/mockProducts';

const FeaturedCollection = () => {
  const featuredProducts = mockProducts.slice(0, 3);

  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div className="container">
        <h2 className="section-title">Featured Collection</h2>
        <div className="product-grid">
          {featuredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} className="product-image" />
              </div>
              <div className="product-info">
                <div className="product-brand">{product.brand}</div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">${product.price}</div>
                <Link to={`/product/${product.id}`} className="btn-secondary">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;