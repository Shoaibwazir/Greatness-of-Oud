import React, { useEffect, useRef, useState } from 'react';
import { 
  Crown, 
  Flower2, 
  Waves, 
  Award, 
  Truck, 
  Shield, 
  Star, 
  Sparkles,
  Heart,
  Globe,
  Clock,
  Quote,
  ChevronRight,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Compass,
  Layers,
  ArrowRight,
  Play,
  CheckCircle,
  Gem,
  Zap,
  Coffee,
  Briefcase,
  ThumbsUp,
  ExternalLink
} from 'lucide-react';
import './AboutPage.css';

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState('top');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  
  // Refs for scroll animations
  const storyRef = useRef(null);
  const valuesRef = useRef(null);
  const craftRef = useRef(null);
  const teamRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    const sections = [storyRef.current, valuesRef.current, craftRef.current, teamRef.current, statsRef.current];
    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    // Counter animation for stats
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const updateCount = () => {
        const target = parseInt(counter.getAttribute('data-target'));
        const count = parseInt(counter.innerText);
        const increment = target / 50;
        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 30);
        } else {
          counter.innerText = target;
        }
      };
      
      const observerCounter = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          updateCount();
          observerCounter.disconnect();
        }
      });
      
      observerCounter.observe(counter);
    });

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      id: 1,
      name: "James Richardson",
      role: "Master Perfumer",
      experience: "25+ Years Experience",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
      bio: "Award-winning perfumer with creations featured in over 50 luxury collections worldwide.",
      quote: "Fragrance is the invisible art that speaks directly to the subconscious soul.",
      awards: ["International Perfume Prize 2019", "Lifetime Achievement Award 2023"]
    },
    {
      id: 2,
      name: "Sophie Laurent",
      role: "Creative Director",
      experience: "20+ Years Experience",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
      bio: "Visionary leader behind our most iconic collections, perfectly blending legacy with modern innovation.",
      quote: "Every bottle we design tells a unique story of unfiltered passion and precision.",
      awards: ["Design Excellence Award 2021", "Innovation Leader 2022"]
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "Head of Ingredient Curation",
      experience: "15+ Years Experience",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80",
      bio: "Expert curator who travels the globe seeking rarest botanical ingredients.",
      quote: "The finest ingredients don't just yield exceptional perfume; they create legacy memories.",
      awards: ["Sustainable Sourcing Award 2020", "Global Artisan Award 2023"]
    }
  ];

  const milestones = [
    { year: "1921", title: "The Parisian Dawn", desc: "Established our premier ancestral compounding atelier in Paris.", icon: <Crown size={24} /> },
    { year: "1955", title: "Continental Leap", desc: "Expanded flagship boutiques into London & New York.", icon: <Globe size={24} /> },
    { year: "1980", title: "The Signature Formula", desc: "Revolutionized natural extraction methods.", icon: <Star size={24} /> },
    { year: "2024", title: "Sustainable Future", desc: "Transitioned to 100% biodegradable luxury packaging.", icon: <Sparkles size={24} /> }
  ];

  const perfumeNotes = {
    top: { title: "Top Notes (The Greeting)", desc: "The immediate splash of citrus, lavender, or crisp fruits that activates upon skin contact. Lasts 5-15 minutes.", ingredients: "Bergamot, Sicilian Lemon, Neroli", color: "#FF6B35" },
    heart: { title: "Heart Notes (The Soul)", desc: "The true character of the fragrance. Deep florals, rich spices, or exotic greens that blossom after initial wear. Lasts 2-4 hours.", ingredients: "Damask Rose, Jasmine Sambac, Cardamom", color: "#E91E63" },
    base: { title: "Base Notes (The Memory)", desc: "The heavy, long-lasting molecular foundation that lingers in the air long after you leave the room. Lasts 8-24 hours.", ingredients: "Oud Wood, Madagascar Vanilla, Sandalwood", color: "#1a1a2e" }
  };

  return (
    <div className="premium-about-scope">
      
      {/* Hero Section with Video Background */}
      <section className="lux-hero">
        <div className="hero-video-bg">
          <video autoPlay loop muted playsInline className="bg-video">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-perfume-bottle-on-a-pedestal-32820-large.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay-dark"></div>
        </div>
        
        <div className="lux-hero-grid">
          <div className="lux-hero-left">
            <div className="hero-meta-tag">
              <Compass size={14} className="spin-icon" />
              <span>ESTABLISHED 1921 • LUXURY HOUSE</span>
            </div>
            <h1>The Architecture of <span className="text-gradient">Timeless Scent</span></h1>
            <p className="hero-subtext">
              We don't manufacture commercial perfumes. We craft deep emotional anchors using rare botanicals, precision science, and raw human artistic intuition.
            </p>
            
            <div className="hero-stats-row">
              <div className="mini-stat-box">
                <h3 className="stat-number" data-target="100">0</h3>
                <p>Curated Formulations</p>
              </div>
              <div className="mini-stat-box">
                <h3 className="stat-number" data-target="100">0</h3>
                <p>Authentic Extracts</p>
              </div>
              <div className="mini-stat-box">
                <h3 className="stat-number" data-target="50000">0</h3>
                <p>Global Connoisseurs</p>
              </div>
            </div>
            
            <div className="hero-cta-group">
              <button className="btn-primary">Explore Collection <ArrowRight size={16} /></button>
              <button className="btn-play"><Play size={16} /> Watch Story</button>
            </div>
          </div>
          
          <div className="lux-hero-right">
            <div className="hero-image-frame animate-float">
              <img src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80" alt="Exquisite Perfume Formulation" />
              <div className="floating-glass-card">
                <Star size={18} className="gold-icon" />
                <div>
                  <h4>Certified Artisanal</h4>
                  <p>100% Authentic Blends</p>
                </div>
              </div>
              <div className="floating-glass-card second">
                <Heart size={18} className="gold-icon" />
                <div>
                  <h4>10,000+</h4>
                  <p>Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Bar */}
      <section className="trust-badges-stripe">
        <div className="lux-container stripe-flex">
          <div className="badge-pill">
            <Truck size={20} />
            <span>Free Insured Shipping Worldwide</span>
          </div>
          <div className="badge-pill">
            <Shield size={20} />
            <span>Secure Encrypted Checkout</span>
          </div>
          <div className="badge-pill">
            <Award size={20} />
            <span>100% Authenticity Guarantee</span>
          </div>
          <div className="badge-pill">
            <Gem size={20} />
            <span>Premium Quality Since 1921</span>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="stats-counter-section" ref={statsRef}>
        <div className="lux-container">
          <div className="stats-grid-modern">
            <div className="stat-card-glow">
              <div className="stat-icon-gold"><Gem size={32} /></div>
              <h3 className="stat-number" data-target="150">0</h3>
              <p>Luxury Fragrances</p>
            </div>
            <div className="stat-card-glow">
              <div className="stat-icon-gold"><Coffee size={32} /></div>
              <h3 className="stat-number" data-target="35">0</h3>
              <p>Premium Brands</p>
            </div>
            <div className="stat-card-glow">
              <div className="stat-icon-gold"><Briefcase size={32} /></div>
              <h3 className="stat-number" data-target="25">0</h3>
              <p>Master Perfumers</p>
            </div>
            <div className="stat-card-glow">
              <div className="stat-icon-gold"><ThumbsUp size={32} /></div>
              <h3 className="stat-number" data-target="98">0</h3>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Story Section */}
      <section className="narrative-section reveal-section" ref={storyRef}>
        <div className="lux-container">
          <div className="narrative-grid">
            <div className="narrative-left-sticky">
              <span className="section-label">OUR LEGACY</span>
              <h2>A Century of <span className="text-gradient">Liquid Artistry</span></h2>
              <p>Every bottle preserves a timeline of heritage, rigorous discovery, and uncompromised luxury craftsmanship passed through four generations.</p>
              <div className="story-quote-card">
                <Quote size={24} className="quote-icon" />
                <p>“Perfume is the ultimate form of memory—a portal to moments we never want to lose. It's the invisible accessory that speaks before you do.”</p>
                <span className="quote-author">— Jean-Baptiste Grenouille</span>
              </div>
              <div className="signature-block">
                <img src="https://via.placeholder.com/150x50?text=Signature" alt="Signature" />
              </div>
            </div>
            
            <div className="narrative-right-timeline">
              {milestones.map((item, idx) => (
                <div className="timeline-node-item" key={idx}>
                  <div className="node-year">{item.year}</div>
                  <div className="node-connector">
                    <div className="node-dot"></div>
                    {idx < milestones.length - 1 && <div className="node-line"></div>}
                  </div>
                  <div className="node-details">
                    <div className="node-icon">{item.icon}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Scent Crafting Section */}
      <section className="craft-section reveal-section" ref={craftRef}>
        <div className="lux-container">
          <div className="section-heading centered">
            <span className="section-label">THE OLFACTORY PYRAMID</span>
            <h2>How We Compose <span className="text-gradient">Masterpieces</span></h2>
            <p>Understand the dynamic evaporation phases that create a premium luxury fragrance profile.</p>
          </div>

          <div className="interactive-tabs-container">
            <div className="tabs-nav-column">
              {Object.keys(perfumeNotes).map((key) => (
                <button 
                  key={key} 
                  className={`tab-btn-trigger ${activeTab === key ? 'active-tab' : ''}`}
                  onClick={() => setActiveTab(key)}
                  style={{ borderColor: activeTab === key ? perfumeNotes[key].color : '#e0e0e0' }}
                >
                  <Layers size={18} />
                  <span>{key.toUpperCase()} NOTES</span>
                </button>
              ))}
            </div>

            <div className="tabs-content-display" style={{ background: `linear-gradient(135deg, ${perfumeNotes[activeTab].color}08, #fff)` }}>
              <div className="tab-pane-card">
                <h3 style={{ color: perfumeNotes[activeTab].color }}>{perfumeNotes[activeTab].title}</h3>
                <p className="pane-desc">{perfumeNotes[activeTab].desc}</p>
                <div className="pane-ingredients-box">
                  <strong>Key Botanical Essences:</strong>
                  <span>{perfumeNotes[activeTab].ingredients}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Values Section */}
      <section className="bento-values-section reveal-section" ref={valuesRef}>
        <div className="lux-container">
          <div className="section-heading centered">
            <span className="section-label">OUR PHILOSOPHY</span>
            <h2>Values That Define <span className="text-gradient">Excellence</span></h2>
          </div>

          <div className="bento-grid-blueprint">
            <div className="bento-card large-span">
              <div className="bento-icon-circle"><Crown size={28} /></div>
              <h3>Uncompromised Pure Quality</h3>
              <p>We work directly with exclusive botanical reserves in Grasse and Madagascar. Rejecting mass synthetic shortcuts, our compounds mature for 90 days before bottling to maximize longevity and depth.</p>
              <div className="bento-badge">✓ Certified Pure Extracts</div>
            </div>

            <div className="bento-card regular-span tall">
              <div className="bento-icon-circle"><Flower2 size={28} /></div>
              <h3>Artisanal Micro-Batching</h3>
              <p>Mass production dilutes precision. Each season, our master curators mix restricted, numbered batches to guarantee total essence authenticity.</p>
              <div className="bento-badge-inline">Limited Global Allocation</div>
            </div>

            <div className="bento-card regular-span">
              <div className="bento-icon-circle"><Waves size={28} /></div>
              <h3>Radical Ecological Duty</h3>
              <p>100% cruelty-free, vegan compounds and infinitely recyclable crystal containers.</p>
              <div className="bento-check"><CheckCircle size={16} /> Carbon Neutral Certified</div>
            </div>

            <div className="bento-card code-box-span">
              <div className="global-reach-flex">
                <div>
                  <h3>Global Sourcing Integrity</h3>
                  <p>Fair-trade sourcing supporting independent agricultural micro-farms in over 15 nations across 4 continents.</p>
                </div>
                <div className="reach-icon-globe"><Globe size={44} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="video-showcase">
        <div className="video-wrapper">
          <img src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1600&q=80" alt="Perfume Making" />
          <div className="video-play-btn">
            <Play size={32} />
          </div>
          <div className="video-caption">Witness the artistry behind every bottle</div>
        </div>
      </section>

      {/* Premium Team Section */}
      <section className="premium-team-section reveal-section" ref={teamRef}>
        <div className="lux-container">
          <div className="section-heading centered">
            <span className="section-label">THE MASTER MINDS</span>
            <h2>The <span className="text-gradient">Authors of Scent</span></h2>
            <p>Our perfumes are composed by legendary visionaries who transform invisible molecules into lasting masterpieces.</p>
          </div>

          <div className="premium-team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="artist-card-v2">
                <div className="artist-avatar-wrapper">
                  <img src={member.image} alt={member.name} />
                  <div className="artist-social-overlay">
                    <a href="#" className="social-circle"><Facebook size={14} /></a>
                    <a href="#" className="social-circle"><Instagram size={14} /></a>
                    <a href="#" className="social-circle"><Twitter size={14} /></a>
                    <a href="#" className="social-circle"><Linkedin size={14} /></a>
                  </div>
                </div>
                
                <div className="artist-card-body">
                  <span className="artist-badge-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <span className="artist-exp">{member.experience}</span>
                  <p className="artist-bio-text">{member.bio}</p>
                  
                  <div className="artist-inner-quote">
                    <Quote size={14} />
                    <p>"{member.quote}"</p>
                  </div>
                  
                  <div className="artist-awards">
                    {member.awards.map((award, idx) => (
                      <span key={idx} className="award-tag">{award}</span>
                    ))}
                  </div>
                  
                  <button className="artist-action-btn">
                    <span>View Portfolio</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="lux-container">
          <div className="section-heading centered">
            <span className="section-label">WHAT OUR CLIENTS SAY</span>
            <h2>Trusted by <span className="text-gradient">Connoisseurs</span> Worldwide</h2>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>"Absolutely exquisite! The longevity and complexity of these fragrances are unmatched. Truly a luxury experience from start to finish."</p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Client" />
                <div>
                  <h4>Sarah Johnson</h4>
                  <span>Loyal Customer since 2019</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>"The attention to detail in every bottle is remarkable. I've never experienced such personalized service and quality craftsmanship."</p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" alt="Client" />
                <div>
                  <h4>David Williams</h4>
                  <span>Collector</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>"Their sustainable approach without compromising on luxury is exactly what we need. The scents are breathtaking and long-lasting."</p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" alt="Client" />
                <div>
                  <h4>Emma Rodriguez</h4>
                  <span>Beauty Influencer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury CTA Banner */}
      <section className="immersive-cta-banner">
        <div className="cta-parallax-bg"></div>
        <div className="cta-overlay-tint"></div>
        <div className="cta-inner-wrapper">
          <Sparkles size={40} className="cta-sparkle-glow" />
          <h2>Ready to Discover Your Signature Scent?</h2>
          <p>Take our digital olfactory pairing assessment or book an intimate 1-on-1 discovery consultation session with a scent expert.</p>
          
          <div className="cta-action-row">
            <button className="btn-lux-primary">Explore Collections <ArrowRight size={16} /></button>
            <button className="btn-lux-secondary">Book Consultation <ExternalLink size={16} /></button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="lux-newsletter-hub">
        <div className="lux-container container-narrow">
          <div className="newsletter-card-frame">
            <div className="newsletter-icon-glow">
              <Sparkles size={32} />
            </div>
            <h3>Join the Inner Circle</h3>
            <p>Unlock private vintage reserves, advance launch private allocations, and deep conceptual journals on scent profiles.</p>
            
            <form className="lux-input-group" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your private email address" className="lux-field" required />
              <button type="submit" className="lux-submit-btn">Request Access →</button>
            </form>
            
            <div className="perk-row">
              <span><CheckCircle size={14} /> Exclusive Previews</span>
              <span><CheckCircle size={14} /> Birthday Gifts</span>
              <span><CheckCircle size={14} /> Early Access Sales</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;