import { Link } from 'react-router-dom';
import { Flower, Sparkles, Watch, ShoppingBag, Shirt, Sparkle, Home as HomeIcon, Truck, Diamond, Lock, Headphones, Gift } from 'lucide-react';
import HeroSection from '../../components/HeroSection/HeroSection';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import { getTrendingProducts, getNewArrivals } from '../../data/products';
import './Home.css';

const Home = () => {
  const trendingProducts = getTrendingProducts().slice(0, 4);
  const newArrivals = getNewArrivals().slice(0, 4);

  const categories = [
    { id: 1, title: 'Flowers', category: 'flowers', icon: <Flower size={24} /> },
    { id: 2, title: 'Jewellery', category: 'jewellery', icon: <Sparkles size={24} /> },
    { id: 3, title: 'Watches', category: 'watches', icon: <Watch size={24} /> },
    { id: 4, title: 'Bags', category: 'bags', icon: <ShoppingBag size={24} /> },
    { id: 5, title: 'Beauty', category: 'beauty', icon: <Sparkle size={24} /> },
    { id: 6, title: 'Accessories', category: 'accessories', icon: <Shirt size={24} /> },
    { id: 7, title: 'Home Decor', category: 'home-decor', icon: <HomeIcon size={24} /> },
    { id: 8, title: 'Gifts', category: 'gifts', icon: <Gift size={24} /> },
  ];

  return (
    <div className="home-page">
      <HeroSection />

      {/* Categories Section */}
      <section className="section bg-soft">
        <div className="container">
          <div className="section-header fade-in-up">
            <span className="section-tag">Explore</span>
            <h2>Shop by Category</h2>
            <p>Find exactly what you're looking for from our curated collections.</p>
          </div>
          
          <div className="category-grid">
            {categories.map(cat => (
              <CategoryCard 
                key={cat.id}
                title={cat.title}
                category={cat.category}
                icon={cat.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section">
        <div className="container">
          <div className="section-header fade-in-up">
            <span className="section-tag">Popular</span>
            <h2>Trending Now</h2>
            <p>Our most loved products that everyone is talking about.</p>
          </div>
          
          <div className="product-grid">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-xl fade-in-up">
            <Link to="/shop" className="btn btn-outline btn-lg">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Offer Banner */}
      <section className="offer-banner-section">
        <div className="container">
          <div className="offer-banner fade-in">
            <div className="offer-content">
              <h3>Special Weekend Sale!</h3>
              <p>Get up to 25% off on selected luxury watches and jewellery.</p>
              <Link to="/shop/jewellery" className="btn btn-primary">Shop Sale</Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section">
        <div className="container">
          <div className="section-header fade-in-up">
            <span className="section-tag">Fresh</span>
            <h2>New Arrivals</h2>
            <p>Discover the latest additions to our beautiful collection.</p>
          </div>
          
          <div className="product-grid">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features / Testimonials */}
      <section className="section bg-soft">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card fade-in-up">
              <div className="feature-icon"><Truck size={32} /></div>
              <h4>Free Shipping</h4>
              <p>On all orders over ₹999</p>
            </div>
            <div className="feature-card fade-in-up" style={{animationDelay: '0.1s'}}>
              <div className="feature-icon"><Diamond size={32} /></div>
              <h4>Premium Quality</h4>
              <p>Curated top-tier products</p>
            </div>
            <div className="feature-card fade-in-up" style={{animationDelay: '0.2s'}}>
              <div className="feature-icon"><Lock size={32} /></div>
              <h4>Secure Payments</h4>
              <p>100% safe & encrypted</p>
            </div>
            <div className="feature-card fade-in-up" style={{animationDelay: '0.3s'}}>
              <div className="feature-icon"><Headphones size={32} /></div>
              <h4>24/7 Support</h4>
              <p>Always here to help you</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
