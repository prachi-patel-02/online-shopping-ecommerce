import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content fade-in-up">
          <span className="hero-subtitle">Premium Quality & Elegance</span>
          <h1 className="hero-title">
            Shop <span>Beautiful</span> Moments
          </h1>
          <p className="hero-desc">
            Discover our curated collection of vibrant flowers, exquisite jewellery, 
            and modern fashion. Delivered with care to make every moment special.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">Shop Now</Link>
            <Link to="/shop/jewellery" className="btn btn-outline btn-lg">View Collections</Link>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <h4>10k+</h4>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <h4>500+</h4>
              <p>Premium Products</p>
            </div>
            <div className="stat-item">
              <h4>24/7</h4>
              <p>Support</p>
            </div>
          </div>
        </div>
        
        <div className="hero-image-wrapper fade-in">
          {/* Decorative elements */}
          <div className="hero-circle hero-circle-1"></div>
          <div className="hero-circle hero-circle-2"></div>
          
          <img 
            src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&q=80&w=1200" 
            alt="Beautiful shopping moments" 
            className="hero-image"
          />
          
          {/* Floating badge */}
          <div className="floating-badge">
            <div className="floating-icon"><Sparkles size={20} color="var(--primary)" /></div>
            <div>
              <p className="floating-title">New Arrivals</p>
              <p className="floating-desc">Just added today</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
