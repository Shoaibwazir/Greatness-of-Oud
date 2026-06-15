import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Truck,
  Gem,
  Undo2,
  Shield,
  Headphones,
  CreditCard,
  Wallet,
  Apple,
  Smartphone,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Heart,
  Star,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ChevronRight
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { name: 'New Arrivals', path: '/shop/new-arrivals' },
      { name: 'Bestsellers', path: '/shop/bestsellers' },
      { name: 'Limited Edition Oud', path: '/shop/limited-edition' },
      { name: 'Gift Sets', path: '/shop/gift-sets' },
      { name: 'Discovery Kits', path: '/shop/discovery-kits' },
      { name: 'All Fragrances', path: '/shop' }
    ],
    support: [
      { name: 'Contact Us', path: '/contact' },
      { name: 'FAQs', path: '/faq' },
      { name: 'Shipping Info', path: '/shipping' },
      { name: 'Returns & Exchange', path: '/returns' },
      { name: 'Track Order', path: '/track-order' },
      { name: 'Size Guide', path: '/size-guide' }
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Story', path: '/story' },
      { name: 'Sustainability', path: '/sustainability' },
      { name: 'Careers', path: '/careers' },
      { name: 'Press', path: '/press' },
      { name: 'Blog', path: '/blog' }
    ],
    legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms & Conditions', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
      { name: 'Accessibility', path: '/accessibility' }
    ]
  };

  const trustBadges = [
    { icon: <Truck size={22} />, title: 'Free Shipping', desc: 'On orders over $100' },
    { icon: <Gem size={22} />, title: '100% Authentic', desc: 'Guaranteed genuine' },
    { icon: <Undo2 size={22} />, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: <Shield size={22} />, title: 'Secure Payment', desc: 'SSL encrypted' },
    { icon: <Headphones size={22} />, title: '24/7 Support', desc: 'Expert assistance' }
  ];

  const paymentMethods = [
    { name: 'Visa', icon: <CreditCard size={18} /> },
    { name: 'Mastercard', icon: <CreditCard size={18} /> },
    { name: 'Amex', icon: <CreditCard size={18} /> },
    { name: 'PayPal', icon: <Wallet size={18} /> },
    { name: 'Apple Pay', icon: <Apple size={18} /> },
    { name: 'Google Pay', icon: <Smartphone size={18} /> }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: <Facebook size={18} />, url: 'https://facebook.com', color: '#1877F2' },
    { name: 'Instagram', icon: <Instagram size={18} />, url: 'https://instagram.com', color: '#E4405F' },
    { name: 'Twitter', icon: <Twitter size={18} />, url: 'https://twitter.com', color: '#1DA1F2' },
    { name: 'LinkedIn', icon: <Linkedin size={18} />, url: 'https://linkedin.com', color: '#0A66C2' },
    { name: 'YouTube', icon: <Youtube size={18} />, url: 'https://youtube.com', color: '#FF0000' }
  ];

  return (
    <footer className="footer-premium">
      
      {/* Newsletter Section */}
      <div className="footer-newsletter-premium">
        <div className="container-premium">
          <div className="newsletter-wrapper-premium">
            <div className="newsletter-content-premium">
              <div className="newsletter-icon">
                <Heart size={28} />
              </div>
              <h3>Join the Inner Circle</h3>
              <p>Subscribe to receive 15% off your first order and exclusive access to new Oud collections</p>
            </div>
            <form className="newsletter-form-premium" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group-premium">
                <input type="email" placeholder="Enter your email address" />
                <button type="submit">
                  Subscribe <Send size={16} />
                </button>
              </div>
              <p className="form-note-premium">✨ No spam. Unsubscribe anytime. ✨</p>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main-premium">
        <div className="container-premium">
          <div className="footer-grid-premium">
            
            {/* Brand Column */}
            <div className="footer-brand-premium">
              <div className="brand-logo-premium">
                <div className="logo-icon-premium">
                  <span>🪔</span>
                </div>
                <div>
                  <h2 className="logo-text-premium">GREATNESS<span>OF OUD</span></h2>
                  <p className="logo-tagline">Luxury Fragrance House</p>
                </div>
              </div>
              <p className="brand-description-premium">
                Crafting the world's finest Oud fragrances using rare ingredients 
                and centuries-old artisanal techniques. Each bottle tells a story of luxury and distinction.
              </p>
              <div className="social-links-premium">
                <h4>Follow Us</h4>
                <div className="social-icons-premium">
                  {socialLinks.map((social) => (
                    <a 
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-premium"
                      style={{ '--hover-color': social.color }}
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links Columns */}
            <div className="footer-links-premium">
              <h4>Shop</h4>
              <ul>
                {footerLinks.shop.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path}>
                      <ChevronRight size={14} />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links-premium">
              <h4>Support</h4>
              <ul>
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path}>
                      <ChevronRight size={14} />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links-premium">
              <h4>Company</h4>
              <ul>
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path}>
                      <ChevronRight size={14} />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="footer-contact-premium">
              <h4>Contact Us</h4>
              <div className="contact-items-premium">
                <div className="contact-item-premium">
                  <Phone size={18} />
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:07897530518">07897530518</a>
                  </div>
                </div>
                <div className="contact-item-premium">
                  <Mail size={18} />
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:Info@greatnessofoud.com">Info@greatnessofoud.com</a>
                  </div>
                </div>
                <div className="contact-item-premium">
                  <MapPin size={18} />
                  <div>
                    <strong>Showroom</strong>
                    <span>London, United Kingdom</span>
                  </div>
                </div>
                <div className="contact-item-premium">
                  <Clock size={18} />
                  <div>
                    <strong>Business Hours</strong>
                    <span>Mon-Fri: 9AM - 6PM GMT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      {/* <div className="footer-trust-premium">
        <div className="container-premium">
          <div className="trust-grid-premium">
            {trustBadges.map((badge, index) => (
              <div key={index} className="trust-item-premium">
                <div className="trust-icon-premium">{badge.icon}</div>
                <div className="trust-text-premium">
                  <h4>{badge.title}</h4>
                  <p>{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* Bottom Bar */}
      <div className="footer-bottom-premium">
        <div className="container-premium">
          <div className="bottom-content-premium">
            <div className="payment-section">
              <span className="payment-label">Secure Payments</span>
              <div className="payment-methods-premium">
                {paymentMethods.map((method, index) => (
                  <span key={index} className="payment-icon-premium" title={method.name}>
                    {method.icon}
                    <span className="payment-name">{method.name}</span>
                  </span>
                ))}
              </div>
            </div>
            
            <div className="copyright-premium">
              <p>&copy; {currentYear} GREATNESS OF OUD. All rights reserved.</p>
              <div className="legal-links-premium">
                <Link to="/privacy">Privacy Policy</Link>
                <span className="separator">•</span>
                <Link to="/terms">Terms of Service</Link>
                <span className="separator">•</span>
                <Link to="/cookies">Cookie Policy</Link>
              </div>
            </div>
            
            <button 
              className="back-to-top-premium"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              ↑ Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;