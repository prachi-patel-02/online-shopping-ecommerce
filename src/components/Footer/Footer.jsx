import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Brand Section */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">
            Glow<span>Basket</span>
          </Link>
          <p className="brand-desc">
            Shop Beautiful Moments. We bring you premium flowers, elegant jewellery, 
            and curated fashion right to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop All</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/login">Login / Sign Up</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h3>Top Categories</h3>
          <ul>
            <li><Link to="/shop/flowers">Flowers</Link></li>
            <li><Link to="/shop/bouquets">Bouquets</Link></li>
            <li><Link to="/shop/jewellery">Jewellery</Link></li>
            <li><Link to="/shop/beauty">Beauty & Cosmetics</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-col newsletter-col">
          <h3>Stay Updated</h3>
          <p>Subscribe to our newsletter for exclusive offers and new arrivals.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-wrapper">
              <input type="email" className="form-input" placeholder="Your email address" required />
            </div>
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container flex-between">
          <p>&copy; {new Date().getFullYear()} GlowBasket. All rights reserved.</p>
          <div className="payment-methods">
             {/* Simple visual representation of payment methods */}
             <span className="badge badge-gray">Visa</span>
             <span className="badge badge-gray">Mastercard</span>
             <span className="badge badge-gray">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
