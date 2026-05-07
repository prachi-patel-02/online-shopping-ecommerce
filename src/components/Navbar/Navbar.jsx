import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Flower, 
  Flower2, 
  Sparkles, 
  Watch, 
  Gift, 
  ShoppingBasket,
  Smartphone,
  CheckCircle,
  Home as HomeIcon,
  Sparkle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const categories = [
  { label: 'Flowers', path: '/shop/flowers', icon: <Flower size={18} /> },
  { label: 'Bouquets', path: '/shop/bouquets', icon: <Flower2 size={18} /> },
  { label: 'Jewellery', path: '/shop/jewellery', icon: <Sparkles size={18} /> },
  { label: 'Watches', path: '/shop/watches', icon: <Watch size={18} /> },
  { label: 'Bags', path: '/shop/bags', icon: <ShoppingBag size={18} /> },
  { label: 'Beauty', path: '/shop/beauty', icon: <Sparkle size={18} /> },
  { label: 'Home Decor', path: '/shop/home-decor', icon: <HomeIcon size={18} /> },
  { label: 'Gifts', path: '/shop/gifts', icon: <Gift size={18} /> },
  { label: 'Accessories', path: '/shop/accessories', icon: <ShoppingBasket size={18} /> },
];

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categoryRef = useRef(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close category dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileDropdownOpen(false);
    navigate('/login');
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsCategoryOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Left: Mobile Menu Toggle & Logo */}
        <div className="navbar-left">
          <button 
            className="mobile-menu-toggle show-mobile"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
            Glow<span>Basket</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className={`navbar-center ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="mobile-menu-header show-mobile">
            <h3>Menu</h3>
            <button className="close-btn" onClick={closeMobileMenu}>
              <X size={24} />
            </button>
          </div>
          
          <ul className="nav-links">
            <li><NavLink to="/" onClick={closeMobileMenu}>Home</NavLink></li>
            <li><NavLink to="/shop" onClick={closeMobileMenu}>Shop</NavLink></li>
            <li className="nav-dropdown" ref={categoryRef}>
              <button 
                className="nav-dropdown-trigger"
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              >
                Categories
                <ChevronDown size={14} className={`chevron ${isCategoryOpen ? 'chevron-up' : ''}`} />
              </button>
              {isCategoryOpen && (
                <div className="nav-dropdown-menu fade-in">
                  {categories.map(cat => (
                    <Link 
                      key={cat.path} 
                      to={cat.path} 
                      className="nav-dropdown-item"
                      onClick={closeMobileMenu}
                    >
                      <span className="dropdown-cat-icon">{cat.icon}</span>
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li><NavLink to="/contact" onClick={closeMobileMenu}>Contact</NavLink></li>
          </ul>

          {/* Mobile bottom actions */}
          {isMobileMenuOpen && (
            <div className="mobile-nav-actions show-mobile">
              {currentUser ? (
                <>
                  <Link to="/profile" className="btn btn-outline btn-full mb-2" onClick={closeMobileMenu}>My Profile</Link>
                  <Link to="/orders" className="btn btn-ghost btn-full mb-2" onClick={closeMobileMenu}>My Orders</Link>
                  <button className="btn btn-ghost btn-full text-red" onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <Link to="/login" className="btn btn-primary btn-full" onClick={closeMobileMenu}>Login / Sign Up</Link>
              )}
            </div>
          )}
        </nav>

        {/* Right: Actions (Search, Wishlist, Cart, Profile) */}
        <div className="navbar-right">
          <Link to="/shop" className="nav-icon-btn hide-mobile" aria-label="Search">
            <Search size={20} />
          </Link>
          
          <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
            <Heart size={20} />
          </Link>

          <Link to="/cart" className="nav-icon-btn cart-btn" aria-label="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <div className="profile-menu-container hide-mobile">
            {currentUser ? (
              <button 
                className="profile-btn"
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              >
                <div className="avatar-initials">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
              </button>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">Login</Link>
            )}

            {/* Profile Dropdown */}
            {currentUser && isProfileDropdownOpen && (
              <div className="profile-dropdown fade-in">
                <div className="dropdown-header">
                  <p className="user-name">{currentUser.name}</p>
                  <p className="user-email">{currentUser.email}</p>
                </div>
                <div className="dropdown-divider"></div>
                <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileDropdownOpen(false)}>My Profile</Link>
                <Link to="/orders" className="dropdown-item" onClick={() => setIsProfileDropdownOpen(false)}>My Orders</Link>
                <Link to="/wishlist" className="dropdown-item" onClick={() => setIsProfileDropdownOpen(false)}>Wishlist</Link>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item text-red" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay fade-in" onClick={closeMobileMenu}></div>
      )}
    </header>
  );
};

export default Navbar;
