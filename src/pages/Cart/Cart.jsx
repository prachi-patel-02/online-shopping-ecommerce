import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Lock, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem/CartItem';
import './Cart.css';

const Cart = () => {
  const { cartItems, cartTotal, cartSubtotal, cartDiscount } = useCart();
  const [coupon, setCoupon] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (coupon) {
      // Fake coupon logic for demo
      alert('Coupon applied successfully! (Demo only)');
      setCoupon('');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="page-layout bg-soft">
        <div className="container">
          <div className="empty-state fade-in">
            <div className="empty-icon"><ShoppingBag size={64} /></div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/shop" className="btn btn-primary mt-2">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-layout bg-soft">
      <div className="container section-sm">
        <h1 className="page-title mb-2xl fade-in-up">Shopping Cart</h1>
        
        <div className="cart-layout">
          {/* Cart Items List */}
          <div className="cart-items-container">
            {cartItems.map((item, index) => (
              <div key={item.id} style={{animationDelay: `${index * 0.1}s`}}>
                <CartItem item={item} />
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary fade-in-up" style={{animationDelay: '0.2s'}}>
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
            </div>
            
            {cartDiscount > 0 && (
              <div className="summary-row text-green">
                <span>Discount</span>
                <span>-₹{cartDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <form onSubmit={handleApplyCoupon} className="coupon-form mt-md">
              <div className="input-wrapper" style={{display: 'flex', gap: '8px'}}>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Coupon Code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <button type="submit" className="btn btn-outline">Apply</button>
              </div>
            </form>

            <button 
              className="btn btn-primary btn-lg btn-full mt-lg"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
              <ArrowRight size={18} style={{marginLeft: '8px'}} />
            </button>
            
            <div className="secure-checkout-badge mt-md text-center flex-center">
               <Lock size={14} style={{marginRight: '6px'}} />
               <span style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
