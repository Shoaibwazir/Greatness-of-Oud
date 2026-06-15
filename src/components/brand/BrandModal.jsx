import React from 'react';
import { Link } from 'react-router-dom';
import { 
  X, 
  Calendar, 
  MapPin, 
  Star, 
  Sparkles,
  Package,
  ExternalLink
} from 'lucide-react';

const BrandModal = ({ brand, onClose, products }) => {
  const brandProducts = products.filter(p => p.brand === brand);
  
  const brandInfo = {
    'Royal Essence': {
      description: 'Since 2010, Royal Essence has been crafting the finest oud-based fragrances, drawing inspiration from ancient Middle Eastern perfumery traditions.',
      founded: '2010',
      origin: 'Dubai, UAE',
      signature: 'Midnight Oud'
    },
    'Fleur de Blanc': {
      description: 'A French perfume house dedicated to creating the most exquisite floral compositions using rare and precious blooms.',
      founded: '2015',
      origin: 'Grasse, France',
      signature: 'Gardenia Bloom'
    },
    'Aqua di Sole': {
      description: 'Inspired by the Mediterranean coastline, Aqua di Sole captures the essence of sun, sea, and summer in every bottle.',
      founded: '2012',
      origin: 'Capri, Italy',
      signature: 'Mediterraneo'
    },
    'Orient Luxe': {
      description: 'Luxury oriental fragrances that blend precious resins, exotic spices, and rich amber notes for an unforgettable experience.',
      founded: '2008',
      origin: 'Istanbul, Turkey',
      signature: 'Golden Amber'
    },
    'Noir Perfumes': {
      description: 'Modern, bold, and unconventional. Noir Perfumes creates dramatic scents for the daring and sophisticated.',
      founded: '2018',
      origin: 'London, UK',
      signature: 'Velvet Rose'
    }
  };

  const info = brandInfo[brand] || {
    description: 'A luxury fragrance house known for exceptional quality and craftsmanship.',
    founded: '2020',
    origin: 'International',
    signature: 'Various'
  };

  return (
    <div className="brand-modal-overlay" onClick={onClose}>
      <div className="brand-modal" onClick={(e) => e.stopPropagation()}>
        <button className="brand-modal-close" onClick={onClose}>
          <X size={20} />
        </button>
        
        <div className="brand-modal-header">
          <div className="brand-modal-icon">
            <Sparkles size={48} />
          </div>
          <h2>{brand}</h2>
          <p className="brand-modal-tagline">Luxury Fragrance House</p>
        </div>
        
        <div className="brand-modal-content">
          <div className="brand-modal-info">
            <div className="info-item">
              <span className="info-label">
                <Calendar size={12} />
                Founded
              </span>
              <span className="info-value">{info.founded}</span>
            </div>
            <div className="info-item">
              <span className="info-label">
                <MapPin size={12} />
                Origin
              </span>
              <span className="info-value">{info.origin}</span>
            </div>
            <div className="info-item">
              <span className="info-label">
                <Star size={12} />
                Signature
              </span>
              <span className="info-value">{info.signature}</span>
            </div>
          </div>
          
          <p className="brand-modal-description">{info.description}</p>
          
          <div className="brand-modal-products">
            <h3>
              <Package size={16} style={{ display: 'inline', marginRight: '8px' }} />
              Available Fragrances ({brandProducts.length})
            </h3>
            <div className="brand-product-list">
              {brandProducts.map(product => (
                <Link 
                  key={product.id} 
                  to={`/product/${product.id}`}
                  className="brand-product-item"
                  onClick={onClose}
                >
                  <span>{product.name}</span>
                  <span className="brand-product-price">
                    ${product.price}
                    <ExternalLink size={14} style={{ marginLeft: '8px' }} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandModal;