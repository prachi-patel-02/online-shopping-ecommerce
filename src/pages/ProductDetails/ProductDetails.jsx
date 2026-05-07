import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Plus, Minus, Heart, Truck, RotateCcw, Lock, ShoppingBag } from 'lucide-react';
import { useProduct } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import { toast } from '../../components/Toast/Toast';
import './ProductDetails.css';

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

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, getRelatedProducts } = useProduct();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const foundProduct = getProductById(id);
    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.images[0]);
      setQuantity(1);
      setRelatedProducts(getRelatedProducts(foundProduct.category, foundProduct.id, 4));
      // Scroll to top when product changes
      window.scrollTo(0, 0);
    } else {
      // Product not found, could redirect to 404
      toast.error('Product not found');
      navigate('/shop');
    }
  }, [id, getProductById, getRelatedProducts, navigate]);

  if (!product) return null;

  const inWishlist = isInWishlist(product.id);
  const discountedPrice = product.discount 
    ? product.price * (1 - product.discount / 100) 
    : product.price;

  const fallbackImage = categoryFallbacks[product.category] || 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800';

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success('Added to cart!');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="page-layout bg-soft">
      {/* Breadcrumb */}
      <div className="breadcrumb-container container">
        <Link to="/" className="breadcrumb-link">Home</Link>
        <span className="breadcrumb-separator">/</span>
        <Link to="/shop" className="breadcrumb-link">Shop</Link>
        <span className="breadcrumb-separator">/</span>
        <Link to={`/shop/${product.category}`} className="breadcrumb-link capitalize">{product.category}</Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">{product.title}</span>
      </div>

      <div className="container pd-container">
        {/* Product Images */}
        <div className="pd-gallery fade-in">
          <div className="pd-main-image-wrapper">
             {product.discount > 0 && (
                <span className="product-badge discount-badge">-{product.discount}%</span>
             )}
             <img 
               src={mainImage} 
               alt={product.title} 
               className="pd-main-image" 
               onError={(e) => {
                 e.target.onerror = null;
                 e.target.src = fallbackImage;
               }}
             />
          </div>
          
          {product.images.length > 1 && (
            <div className="pd-thumbnails">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  className={`pd-thumb-btn ${mainImage === img ? 'active' : ''}`}
                  onClick={() => setMainImage(img)}
                >
                  <img 
                    src={img} 
                    alt={`${product.title} ${idx + 1}`} 
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="pd-info fade-in-up">
          <div className="pd-header">
            <h1 className="pd-title">{product.title}</h1>
            <div className="pd-meta">
              <div className="stars">
                 <Star size={16} fill="currentColor" stroke="none" />
                 <span className="rating-val">{product.rating}</span>
                 <span className="review-count">({product.reviews} reviews)</span>
              </div>
              <span className="stock-badge">In Stock ({product.stock})</span>
            </div>
          </div>

          <div className="pd-price-area">
            <span className="pd-price">₹{discountedPrice.toLocaleString('en-IN')}</span>
            {product.discount > 0 && (
              <span className="pd-original-price">₹{product.price.toLocaleString('en-IN')}</span>
            )}
          </div>

          <div className="pd-description">
            <p>{product.description}</p>
          </div>

          <div className="pd-actions">
            <div className="quantity-selector pd-qty">
              <button 
                className="qty-btn" 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              ><Minus size={14} /></button>
              <span className="qty-value">{quantity}</span>
              <button 
                className="qty-btn" 
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              ><Plus size={14} /></button>
            </div>

            <div className="pd-buttons">
              <button className="btn btn-outline btn-lg flex-1" onClick={handleAddToCart}>
                <ShoppingBag size={18} style={{marginRight: '8px'}} />
                Add to Cart
              </button>
              <button className="btn btn-primary btn-lg flex-1" onClick={handleBuyNow}>
                Buy Now
              </button>
              <button 
                className={`btn btn-ghost pd-wishlist-btn ${inWishlist ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle Wishlist"
              >
                <Heart size={24} fill={inWishlist ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

          <div className="pd-features">
            <div className="pd-feature">
              <Truck size={20} />
              <span>Free Delivery over ₹999</span>
            </div>
            <div className="pd-feature">
              <RotateCcw size={20} />
              <span>Easy 30-Day Returns</span>
            </div>
            <div className="pd-feature">
              <Lock size={20} />
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section bg-card border-top">
          <div className="container">
            <div className="section-header">
              <h2>You Might Also Like</h2>
            </div>
            <div className="product-grid">
              {relatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
