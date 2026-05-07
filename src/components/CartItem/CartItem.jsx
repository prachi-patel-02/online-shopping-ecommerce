import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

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

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  
  const discountedPrice = item.discount 
    ? item.price * (1 - item.discount / 100) 
    : item.price;
    
  const itemTotal = discountedPrice * item.quantity;

  const fallbackImage = categoryFallbacks[item.category] || 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800';

  const handleDecrease = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  return (
    <div className="cart-item fade-in">
      <div className="cart-item-image">
        <Link to={`/product/${item.id}`}>
          <img 
            src={item.image} 
            alt={item.title} 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImage;
            }}
          />
        </Link>
      </div>
      
      <div className="cart-item-details">
        <div className="cart-item-header">
          <div>
            <span className="cart-item-category">{item.category}</span>
            <Link to={`/product/${item.id}`} className="cart-item-title-link">
              <h4 className="cart-item-title">{item.title}</h4>
            </Link>
          </div>
          <button 
            className="cart-item-remove"
            onClick={() => removeFromCart(item.id)}
            aria-label="Remove item"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="cart-item-footer">
          <div className="cart-item-price-group">
            <span className="cart-item-price">₹{discountedPrice.toLocaleString('en-IN')}</span>
            {item.discount > 0 && (
              <span className="cart-item-original-price">₹{item.price.toLocaleString('en-IN')}</span>
            )}
          </div>

          <div className="cart-item-controls">
            <div className="quantity-selector">
              <button 
                className="qty-btn" 
                onClick={handleDecrease}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="qty-value">{item.quantity}</span>
              <button 
                className="qty-btn" 
                onClick={handleIncrease}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
            <div className="cart-item-total">
              ₹{itemTotal.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
