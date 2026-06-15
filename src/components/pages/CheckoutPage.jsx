import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Truck, 
  Shield, 
  CreditCard, 
  Wallet,
  ArrowLeft,
  CheckCircle,
  Lock
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createOrder } from '../../services/api';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  const [errors, setErrors] = useState({});

  const subtotal = getCartTotal();
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required';
    if (!formData.cardNumber) newErrors.cardNumber = 'Card number is required';
    if (!formData.cardName) newErrors.cardName = 'Cardholder name is required';
    if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required';
    if (!formData.cvv) newErrors.cvv = 'CVV is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (cartItems.length === 0) return;

    setIsProcessing(true);
    try {
      const result = await createOrder({
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          brand: item.brand,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone
        },
        shipping: {
          address: formData.address,
          apartment: formData.apartment,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        paymentMethod: 'card',
        totals: { subtotal, shipping, tax, total }
      });

      setOrderNumber(result.order.orderNumber);
      clearCart();
      setOrderComplete(true);
    } catch (error) {
      setErrors({ submit: error.message || 'Failed to place order. Please try again.' });
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0 && !orderComplete) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <h2>Your cart is empty</h2>
          <p>Add some fragrances before checking out</p>
          <Link to="/shop" className="btn-primary">Go to Shop</Link>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="checkout-success">
        <div className="success-container">
          <div className="success-icon"><CheckCircle size={64} /></div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your purchase. Order #{orderNumber}</p>
          <p>You will receive a confirmation email shortly.</p>
          <Link to="/shop" className="continue-shopping-btn">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-header">
          <Link to="/cart" className="back-to-cart"><ArrowLeft size={18} /> Back to Cart</Link>
          <h1>Checkout</h1>
          <p>Complete your order information below</p>
        </div>
        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2 className="section-title">Personal Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" className={errors.firstName ? 'error' : ''} />
                  {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" className={errors.lastName ? 'error' : ''} />
                  {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className={errors.email ? 'error' : ''} />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className={errors.phone ? 'error' : ''} />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Shipping Information</h2>
              <div className="form-group">
                <label>Street Address *</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="123 Main Street" className={errors.address ? 'error' : ''} />
                {errors.address && <span className="error-message">{errors.address}</span>}
              </div>
              <div className="form-group">
                <label>Apartment, Suite, etc. (Optional)</label>
                <input type="text" name="apartment" value={formData.apartment} onChange={handleChange} placeholder="Apt 4B" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="New York" className={errors.city ? 'error' : ''} />
                  {errors.city && <span className="error-message">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="NY" className={errors.state ? 'error' : ''} />
                  {errors.state && <span className="error-message">{errors.state}</span>}
                </div>
                <div className="form-group">
                  <label>ZIP Code *</label>
                  <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="10001" className={errors.zipCode ? 'error' : ''} />
                  {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Payment Information</h2>
              <div className="payment-methods">
                <div className="payment-icons"><CreditCard size={24} /><Wallet size={24} /></div>
              </div>
              <div className="form-group">
                <label>Card Number *</label>
                <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" className={errors.cardNumber ? 'error' : ''} />
                {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
              </div>
              <div className="form-group">
                <label>Cardholder Name *</label>
                <input type="text" name="cardName" value={formData.cardName} onChange={handleChange} placeholder="John Doe" className={errors.cardName ? 'error' : ''} />
                {errors.cardName && <span className="error-message">{errors.cardName}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date *</label>
                  <input type="text" name="expiryDate" value={formData.expiryDate} onChange={handleChange} placeholder="MM/YY" className={errors.expiryDate ? 'error' : ''} />
                  {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
                </div>
                <div className="form-group">
                  <label>CVV *</label>
                  <input type="password" name="cvv" value={formData.cvv} onChange={handleChange} placeholder="123" className={errors.cvv ? 'error' : ''} />
                  {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                </div>
              </div>
            </div>

            {errors.submit && <p className="error-message submit-error">{errors.submit}</p>}

            <button type="submit" className="place-order-btn" disabled={isProcessing}>
              {isProcessing ? 'Processing...' : `Place Order • $${total.toFixed(2)}`}
            </button>
          </form>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p className="item-brand">{item.brand}</p>
                    <div className="item-meta">
                      <span className="item-quantity">Qty: {item.quantity}</span>
                      <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="summary-totals">
              <div className="total-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="total-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
              <div className="total-row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
              <div className="total-row grand-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            <div className="trust-badges">
              <div className="trust-badge"><Shield size={16} /><span>Secure Payment</span></div>
              <div className="trust-badge"><Lock size={16} /><span>SSL Encrypted</span></div>
              <div className="trust-badge"><Truck size={16} /><span>Free Shipping Over $100</span></div>
            </div>
            <div className="guarantee"><p>Your payment information is securely processed. We do not store credit card details.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
