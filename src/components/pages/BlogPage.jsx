import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Calendar, 
  User, 
  Tag, 
  Clock, 
  ChevronRight,
  Heart, 
  Share2, 
  Bookmark,
  MessageCircle,
  Eye,
  TrendingUp,
  Sparkles,
  Crown,
  Flower2,
  Waves,
  Moon,
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  X
} from 'lucide-react';
import './BlogPage.css';

const BlogPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [likedPosts, setLikedPosts] = useState({});
  const [savedPosts, setSavedPosts] = useState({});
  const [selectedPost, setSelectedPost] = useState(null);
  const [emailForNewsletter, setEmailForNewsletter] = useState('');

  // Blog Posts Data
  const blogPosts = [
    {
      id: 1,
      title: "The Art of Perfume Layering: Create Your Signature Scent",
      excerpt: "Discover the ancient art of combining fragrances to create a unique scent that tells your personal story. Learn layering techniques from master perfumers.",
      content: `Perfume layering is an art form that allows you to create a truly unique signature scent. By combining different fragrances, you can achieve a complexity that no single perfume can offer.

      The key to successful layering is understanding fragrance notes. Top notes are what you smell immediately, heart notes emerge after a few minutes, and base notes last the longest.

      Start with a base fragrance - something woody or musky. Then add a lighter floral or citrus scent on top. The result is a multidimensional aroma that evolves throughout the day.`,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
      category: "Tips & Tricks",
      author: "Isabelle Laurent",
      authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      date: "May 15, 2024",
      readTime: "5 min read",
      views: 1247,
      comments: 23,
      tags: ["Layering", "Tips", "Signature Scent"]
    },
    {
      id: 2,
      title: "Guide to Choosing the Perfect Fragrance for Every Season",
      excerpt: "From fresh spring florals to warm winter woods, discover which scents work best for each season and how to transition your fragrance wardrobe.",
      content: `Just as you change your wardrobe with the seasons, your fragrance should also evolve. Spring calls for fresh florals, summer demands light citrus, autumn welcomes warm spices, and winter embraces deep woods.

      Spring: Look for green notes, white flowers, and light musk. Summer: Citrus, aquatic, and herbaceous scents. Autumn: Warm spices, amber, and vanilla. Winter: Rich woods, oud, and leather.`,
      image: "https://images.unsplash.com/photo-1588392382834-89a859ce8e83?w=800&q=80",
      category: "Guide",
      author: "Marcus Chen",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      date: "May 10, 2024",
      readTime: "7 min read",
      views: 892,
      comments: 15,
      tags: ["Seasonal", "Guide", "Selection"]
    },
    {
      id: 3,
      title: "Behind the Bottle: The Making of a Luxury Perfume",
      excerpt: "Take an exclusive look inside the fascinating process of creating a luxury fragrance, from raw ingredient sourcing to the final bottle.",
      content: `Creating a luxury perfume is an intricate process that can take years. It begins with sourcing the finest ingredients from around the world - jasmine from Grasse, oud from Assam, vanilla from Madagascar.

      Master perfumers, known as 'noses', blend hundreds of ingredients to achieve the perfect balance. The process involves extensive testing, adjustments, and aging before the final formula is approved.`,
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
      category: "Behind the Scenes",
      author: "Dr. Helena Rossi",
      authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      date: "May 5, 2024",
      readTime: "8 min read",
      views: 2156,
      comments: 42,
      tags: ["Craftsmanship", "Luxury", "Behind the Scenes"]
    },
    {
      id: 4,
      title: "Top 10 Most Iconic Fragrances of All Time",
      excerpt: "From Chanel No. 5 to Creed Aventus, explore the legendary scents that have stood the test of time and changed perfumery forever.",
      content: `Some fragrances transcend time and become cultural icons. Chanel No. 5 revolutionized perfumery with its aldehyde composition. Dior Sauvage redefined modern masculinity.

      This list includes fragrances that have influenced generations and continue to be bestsellers decades after their creation. Each tells a unique story of innovation and artistry.`,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
      category: "Classics",
      author: "William Turner",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      date: "April 28, 2024",
      readTime: "10 min read",
      views: 3241,
      comments: 67,
      tags: ["Iconic", "Classics", "History"]
    },
    {
      id: 5,
      title: "Sustainable Luxury: The Future of Clean Fragrances",
      excerpt: "How luxury perfume houses are embracing sustainability without compromising on quality or sophistication.",
      content: `The fragrance industry is undergoing a green revolution. Luxury brands are now focusing on sustainable sourcing, eco-friendly packaging, and clean ingredients.

      From biodegradable bottles to ethically harvested ingredients, discover how your favorite perfume houses are protecting the planet while delivering exceptional scents.`,
      image: "https://images.unsplash.com/photo-1541108564883-bde6d3309018?w=800&q=80",
      category: "Sustainability",
      author: "Emma Green",
      authorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80",
      date: "April 20, 2024",
      readTime: "6 min read",
      views: 1567,
      comments: 34,
      tags: ["Sustainability", "Eco-friendly", "Luxury"]
    },
    {
      id: 6,
      title: "Understanding Fragrance Notes: Top, Heart, and Base",
      excerpt: "A beginner's guide to understanding how perfumes evolve on your skin throughout the day.",
      content: `Every perfume is composed of three layers of notes. Top notes are what you smell immediately - they last 5-15 minutes. Heart notes emerge as the top notes fade and last several hours.

      Base notes are the foundation of the fragrance and can last up to 24 hours. Understanding these layers helps you choose fragrances that will perform the way you want.`,
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
      category: "Education",
      author: "Sophia Martinez",
      authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
      date: "April 15, 2024",
      readTime: "4 min read",
      views: 934,
      comments: 18,
      tags: ["Education", "Notes", "Beginner"]
    }
  ];

  // Categories with counts
  const categories = [
    { name: 'All', count: blogPosts.length, icon: <Sparkles size={16} /> },
    { name: 'Tips & Tricks', count: blogPosts.filter(p => p.category === 'Tips & Tricks').length, icon: <Crown size={16} /> },
    { name: 'Guide', count: blogPosts.filter(p => p.category === 'Guide').length, icon: <Flower2 size={16} /> },
    { name: 'Behind the Scenes', count: blogPosts.filter(p => p.category === 'Behind the Scenes').length, icon: <Waves size={16} /> },
    { name: 'Classics', count: blogPosts.filter(p => p.category === 'Classics').length, icon: <Moon size={16} /> },
    { name: 'Sustainability', count: blogPosts.filter(p => p.category === 'Sustainability').length, icon: <TrendingUp size={16} /> },
    { name: 'Education', count: blogPosts.filter(p => p.category === 'Education').length, icon: <Bookmark size={16} /> }
  ];

  // Filter posts based on search and category
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLike = (postId) => {
    setLikedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleSave = (postId) => {
    setSavedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleShare = (post) => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href + `/blog/${post.id}`
      });
    } else {
      alert('Share this post: ' + post.title);
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (emailForNewsletter) {
      alert(`Thanks for subscribing! We'll send updates to ${emailForNewsletter}`);
      setEmailForNewsletter('');
    }
  };

  // Popular posts (most viewed)
  const popularPosts = [...blogPosts].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <div className="blog-hero">
        <div className="blog-hero-bg"></div>
        <div className="blog-hero-content">
          <span className="blog-hero-badge">Fragrance Journal</span>
          <h1>The Scent <span className="highlight">Chronicles</span></h1>
          <p>Explore the art, science, and stories behind the world's most exquisite fragrances</p>
          <div className="blog-hero-stats">
            <div className="stat">
              <span className="stat-number">{blogPosts.length}+</span>
              <span className="stat-label">Articles</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Expert Contributors</span>
            </div>
            <div className="stat">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Monthly Readers</span>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-container">
        {/* Search and Filter Bar */}
        <div className="blog-toolbar">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search articles..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="categories-scroll">
            {categories.map(cat => (
              <button
                key={cat.name}
                className={`category-chip ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                {cat.icon}
                {cat.name}
                <span className="count">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="blog-grid">
          {/* Main Content - Blog Posts */}
          <div className="blog-main">
            {filteredPosts.length === 0 ? (
              <div className="no-results">
                <Search size={64} />
                <h3>No articles found</h3>
                <p>Try adjusting your search or filter to find what you're looking for.</p>
                <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="posts-grid">
                {filteredPosts.map(post => (
                  <article key={post.id} className="blog-post-card">
                    <div className="post-image">
                      <img src={post.image} alt={post.title} />
                      <div className="post-category">{post.category}</div>
                      <div className="post-actions-overlay">
                        <button onClick={() => handleLike(post.id)} className={`action-icon ${likedPosts[post.id] ? 'liked' : ''}`}>
                          <Heart size={18} fill={likedPosts[post.id] ? '#ff4444' : 'none'} />
                        </button>
                        <button onClick={() => handleSave(post.id)} className={`action-icon ${savedPosts[post.id] ? 'saved' : ''}`}>
                          <Bookmark size={18} fill={savedPosts[post.id] ? '#D4AF37' : 'none'} />
                        </button>
                        <button onClick={() => handleShare(post)} className="action-icon">
                          <Share2 size={18} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="post-content">
                      <div className="post-meta">
                        <span className="meta-item">
                          <Calendar size={14} />
                          {post.date}
                        </span>
                        <span className="meta-item">
                          <Clock size={14} />
                          {post.readTime}
                        </span>
                        <span className="meta-item">
                          <Eye size={14} />
                          {post.views} views
                        </span>
                      </div>
                      
                      <h2 className="post-title">{post.title}</h2>
                      <p className="post-excerpt">{post.excerpt}</p>
                      
                      <div className="post-footer">
                        <div className="post-author">
                          <img src={post.authorAvatar} alt={post.author} />
                          <div>
                            <span className="author-name">{post.author}</span>
                            <span className="author-title">Contributor</span>
                          </div>
                        </div>
                        <Link to={`/blog/${post.id}`} className="read-more">
                          Read More <ChevronRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="blog-sidebar">
            {/* Newsletter Widget */}
            <div className="sidebar-widget newsletter-widget">
              <div className="widget-icon">
                <Sparkles size={32} />
              </div>
              <h3>Subscribe to Our Newsletter</h3>
              <p>Get the latest fragrance insights and exclusive offers delivered to your inbox.</p>
              <form onSubmit={handleNewsletterSubmit}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  value={emailForNewsletter}
                  onChange={(e) => setEmailForNewsletter(e.target.value)}
                  required
                />
                <button type="submit">Subscribe</button>
              </form>
              <span className="newsletter-note">No spam. Unsubscribe anytime.</span>
            </div>

            {/* Popular Posts Widget */}
            <div className="sidebar-widget">
              <h3>
                <TrendingUp size={18} />
                Most Popular
              </h3>
              <div className="popular-posts">
                {popularPosts.map(post => (
                  <Link to={`/blog/${post.id}`} key={post.id} className="popular-post">
                    <img src={post.image} alt={post.title} />
                    <div className="popular-post-info">
                      <h4>{post.title}</h4>
                      <span>{post.views} views</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories Widget */}
            <div className="sidebar-widget">
              <h3>
                <Tag size={18} />
                Categories
              </h3>
              <div className="categories-list">
                {categories.map(cat => (
                  <button
                    key={cat.name}
                    className={`category-item ${selectedCategory === cat.name ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.name)}
                  >
                    {cat.icon}
                    <span>{cat.name}</span>
                    <span className="count">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Post Widget */}
            <div className="sidebar-widget featured-widget">
              <div className="featured-badge">
                <Crown size={14} /> Editor's Pick
              </div>
              <img src={blogPosts[2]?.image} alt="Featured" />
              <h4>{blogPosts[2]?.title}</h4>
              <p>{blogPosts[2]?.excerpt.substring(0, 100)}...</p>
              <Link to={`/blog/${blogPosts[2]?.id}`} className="featured-link">
                Read Article <ArrowRight size={14} />
              </Link>
            </div>

            {/* Follow Us Widget */}
            <div className="sidebar-widget">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#" className="social-link facebook"><Facebook size={20} /></a>
                <a href="#" className="social-link twitter"><Twitter size={20} /></a>
                <a href="#" className="social-link linkedin"><Linkedin size={20} /></a>
                <a href="#" className="social-link email"><Mail size={20} /></a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;