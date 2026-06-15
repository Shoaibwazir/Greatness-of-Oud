import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  Sparkles, 
  CheckCircle, 
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  MessageCircle,
  Gift,
  Truck,
  Shield,
  Headphones,
  Star,
  ArrowRight,
  Heart,
  User,
  Calendar
} from 'lucide-react';
import { submitContact } from '../../services/api';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const result = await submitContact(formData);
      setFormStatus({
        submitted: true,
        success: true,
        message: result.message || 'Thank you for your message! Our team will respond within 24 hours.'
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      setFormStatus({
        submitted: true,
        success: false,
        message: error.message || 'Failed to send message. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: 'Visit Our Boutique',
      details: ['123 Fifth Avenue', 'New York, NY 10001'],
      action: 'Get Directions →',
      color: '#C6A43F'
    },
    {
      icon: <Phone size={24} />,
      title: 'Call Concierge',
      details: ['+1 (888) 452-7890', 'Mon-Sat: 9am - 8pm EST'],
      action: 'Call Now →',
      color: '#C6A43F'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email Support',
      details: ['hello@scentoraluxe.com', 'support@scentoraluxe.com'],
      action: 'Send Email →',
      color: '#C6A43F'
    },
    {
      icon: <Clock size={24} />,
      title: 'Business Hours',
      details: ['Mon-Fri: 10am - 8pm', 'Sat: 11am - 6pm', 'Sun: 12pm - 5pm'],
      action: 'Book Appointment →',
      color: '#C6A43F'
    }
  ];

  const faqs = [
    {
      question: 'How long does shipping take?',
      answer: 'Domestic orders typically arrive within 2-4 business days via express shipping. International orders may take 5-10 business days depending on your location.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Yes! We ship to over 80 countries worldwide. Shipping costs and delivery times vary by destination.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for unused and unopened products in their original packaging.'
    },
    {
      question: 'Are your products cruelty-free?',
      answer: 'Absolutely! All Scentora Luxe products are 100% cruelty-free and never tested on animals.'
    },
    {
      question: 'Can I sample fragrances before purchasing?',
      answer: 'Yes! We offer a discovery set with 5 sample vials for $25, redeemable against your first full-size purchase.'
    },
    {
      question: 'Do you offer gift wrapping?',
      answer: 'Yes, complimentary luxury gift wrapping is available for all orders with a personal message.'
    }
  ];

  const socialLinks = [
    { icon: <Instagram size={18} />, name: 'Instagram', url: '#', color: '#E4405F' },
    { icon: <Facebook size={18} />, name: 'Facebook', url: '#', color: '#1877F2' },
    { icon: <Twitter size={18} />, name: 'Twitter', url: '#', color: '#1DA1F2' },
    { icon: <Linkedin size={18} />, name: 'LinkedIn', url: '#', color: '#0A66C2' }
  ];

  return (
    <div className="contact-page-light">
      
      {/* Hero Section */}
      <div className="contact-hero-light">
        <div className="hero-bg-light"></div>
        <div className="hero-content-light">
          <div className="hero-badge-light">
            <Sparkles size={14} />
            <span>WE'D LOVE TO HEAR FROM YOU</span>
          </div>
          <h1 className="hero-title-light">
            Let's Start a <span className="title-highlight-light">Conversation</span>
          </h1>
          <p className="hero-subtitle-light">
            Whether you have a question about our fragrances, need assistance with an order,<br />
            or simply want to say hello — our dedicated team is here to help.
          </p>
          <div className="hero-cta-light">
            <a href="#contact-form" className="btn-primary-light">Send Message</a>
            <a href="#faq" className="btn-secondary-light">Read FAQ</a>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="contact-info-light">
        <div className="container-light">
          <div className="info-cards-light">
            {contactInfo.map((info, index) => (
              <div key={index} className="info-card-light">
                <div className="info-icon-light" style={{ backgroundColor: `${info.color}10`, color: info.color }}>
                  {info.icon}
                </div>
                <h3>{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx}>{detail}</p>
                ))}
                <a href="#" className="info-link-light">{info.action}</a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Contact Section */}
      <div className="main-contact-light" id="contact-form">
        <div className="container-light">
          <div className="contact-grid-light">
            
            {/* Contact Form */}
            <div className="form-wrapper-light">
              <div className="form-header-light">
                <span className="form-badge-light">Get in Touch</span>
                <h2>Send Us a Message</h2>
                <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              </div>

              {formStatus.submitted && formStatus.success && (
                <div className="success-message-light">
                  <CheckCircle size={20} />
                  <div>
                    <strong>Message Sent Successfully!</strong>
                    <p>{formStatus.message}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form-light">
                <div className="form-row-light">
                  <div className="input-group-light">
                    <label htmlFor="name">
                      <User size={14} />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="input-group-light">
                    <label htmlFor="email">
                      <Mail size={14} />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="hello@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row-light">
                  <div className="input-group-light">
                    <label htmlFor="phone">
                      <Phone size={14} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+1 (888) 123-4567"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="input-group-light">
                    <label htmlFor="subject">
                      <MessageCircle size={14} />
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Order Inquiry, Product Question, etc."
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="input-group-light full-width">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn-light" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>Sending <span className="dot-animation">...</span></>
                  ) : (
                    <>Send Message <Send size={16} /></>
                  )}
                </button>
              </form>
            </div>

            {/* Right Side - Map & Connect */}
            <div className="connect-wrapper-light">
              <div className="map-card-light">
                <h3>Visit Our Flagship Boutique</h3>
                <div className="map-container-light">
                  <iframe
                    title="Store Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb1c4a5%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1644262071786!5m2!1sen!2sus"
                    width="100%"
                    height="200"
                    style={{ border: 0, borderRadius: '12px' }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
                
                <div className="hours-card-light">
                  <h4>Boutique Hours</h4>
                  <div className="hours-list">
                    <div><span>Monday - Friday:</span><strong>10am - 8pm</strong></div>
                    <div><span>Saturday:</span><strong>11am - 6pm</strong></div>
                    <div><span>Sunday:</span><strong>12pm - 5pm</strong></div>
                  </div>
                </div>

                <div className="connect-social-light">
                  <h4>Connect With Us</h4>
                  <div className="social-links-light">
                    {socialLinks.map((social, index) => (
                      <a key={index} href={social.url} className="social-link-light" style={{ '--hover-color': social.color }}>
                        {social.icon}
                        <span>{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Perks Banner */}
      <div className="perks-banner-light">
        <div className="container-light">
          <div className="perks-grid-light">
            <div className="perk-light">
              <Truck size={20} />
              <div>
                <h4>Free Shipping Worldwide</h4>
                <p>On orders over $100</p>
              </div>
            </div>
            <div className="perk-light">
              <Shield size={20} />
              <div>
                <h4>Secure Payment</h4>
                <p>100% encrypted transactions</p>
              </div>
            </div>
            <div className="perk-light">
              <Headphones size={20} />
              <div>
                <h4>24/7 Concierge Support</h4>
                <p>Always here to help</p>
              </div>
            </div>
            <div className="perk-light">
              <Gift size={20} />
              <div>
                <h4>Luxury Gift Wrapping</h4>
                <p>Complimentary with every order</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section-light" id="faq">
        <div className="container-light">
          <div className="faq-header-light">
            <div className="faq-badge-light">
              <Star size={14} />
              <span>FAQ</span>
            </div>
            <h2>Frequently Asked Questions</h2>
            <p>Find quick answers to common questions about our products and services</p>
          </div>

          <div className="faq-grid-light">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item-light ${activeFaq === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question-light">
                  <h3>{faq.question}</h3>
                  <div className="faq-icon-light">{activeFaq === index ? '−' : '+'}</div>
                </div>
                <div className={`faq-answer-light ${activeFaq === index ? 'show' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="newsletter-light">
        <div className="container-light">
          <div className="newsletter-card-light">
            <div className="newsletter-icon-light">
              <Heart size={28} />
            </div>
            <h3>Join Our Inner Circle</h3>
            <p>Subscribe to receive exclusive offers, early access to new collections, and 10% off your first order.</p>
            <form className="newsletter-form-light" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group-newsletter">
                <input type="email" placeholder="Enter your email address" />
                <button type="submit">Subscribe →</button>
              </div>
            </form>
            <div className="newsletter-note-light">
              <CheckCircle size={12} /> No spam, unsubscribe anytime
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;