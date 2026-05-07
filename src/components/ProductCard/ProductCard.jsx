import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

const categoryFallbacks = {
  flowers: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&q=80&w=800',
  bouquets: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
  jewellery: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
  watches: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800',
  bags: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=800',
  beauty: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
  gifts: 'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&q=80&w=800',
  accessories: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800',
};

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  
  const inWishlist = isInWishlist(product.id);
  const discountedPrice = product.discount 
    ? product.price * (1 - product.discount / 100) 
    : product.price;

  const fallbackImage = categoryFallbacks[product.category] || 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800';

  return (
    <div className="product-card fade-in-up">
      <div className="product-card-image-wrapper">
        {product.discount > 0 && (
          <span className="product-badge discount-badge">-{product.discount}%</span>
        )}
        {product.tags && product.tags.includes('new') && (
          <span className="product-badge new-badge">New</span>
        )}
        
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.images[0]} 
            alt={product.title} 
            className="product-card-image"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImage;
            }}
          />
        </Link>

        {/* Hover Actions */}
        <div className="product-card-actions">
          <button 
            className={`action-btn ${inWishlist ? 'active' : ''}`}
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle Wishlist"
          >
            <Heart size={18} fill={inWishlist ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <div className="product-card-content">
        <div className="product-card-meta">
          <span className="product-category">{product.category}</span>
          <div className="stars">
             <Star size={12} fill="currentColor" stroke="none" />
             <span>{product.rating}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title">{product.title}</h3>
        </Link>

        <div className="product-card-footer">
          <div className="price-group">
            <span className="price-current">₹{discountedPrice.toLocaleString('en-IN')}</span>
            {product.discount > 0 && (
              <span className="price-original">₹{product.price.toLocaleString('en-IN')}</span>
            )}
          </div>
          
          <button 
            className="btn btn-primary btn-sm add-cart-btn"
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingBag size={14} style={{marginRight: '4px'}} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
