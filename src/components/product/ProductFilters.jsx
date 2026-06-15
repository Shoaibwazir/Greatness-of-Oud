import React from 'react';

const ProductFilters = ({ families, selectedFamily, onFamilyChange }) => {
  return (
    <div className="filter-buttons">
      {families.map(family => (
        <button
          key={family}
          className={`filter-btn ${selectedFamily === family ? 'active' : ''}`}
          onClick={() => onFamilyChange(family)}
        >
          {family}
        </button>
      ))}
    </div>
  );
};

export default ProductFilters;