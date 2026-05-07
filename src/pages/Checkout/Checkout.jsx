import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, Smartphone, Banknote, Trash2, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { addUserOrder } from '../../utils/localStorageHelpers';
import { toast } from '../../components/Toast/Toast';
import './Checkout.css';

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

const Checkout = () => {
  const { cartItems, cartTotal, cartSubtotal, cartDiscount, clearCart, updateQuantity, removeFromCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: Delivery, 2: Payment, 3: Success
  const [loading, setLoading] = useState(false);
  
  const [address, setAddress] = useState({
    firstName: currentUser?.name.split(' ')[0] || '',
    lastName: currentUser?.name.split(' ')[1] || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('card'); // card, cod, upi

  // Redirect if cart is empty and not on success step
  if (cartItems.length === 0 && step !== 3) {
    navigate('/cart');
    return null;
  }

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleDeliverySubmit = (e) => {
    e.preventDefault();
    setStep(2);
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // Create Order Object
      const newOrder = {
        id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toISOString(),
        status: 'Processing',
        items: [...cartItems],
        total: cartTotal,
        address: { ...address },
        paymentMethod
      };

      // Save to localStorage under user
      if (currentUser) {
        addUserOrder(currentUser.id, newOrder);
      }

      // Clear cart context
      clearCart();
      
      setLoading(false);
      setStep(3);
      toast.success('Order placed successfully!');
      window.scrollTo(0, 0);
    }, 1500);
  };

  if (step === 3) {
    return (
      <div className="page-layout bg-soft">
        <div className="container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh'}}>
          <div className="empty-state fade-in bg-card" style={{borderRadius: 'var(--radius-xl)', padding: 'var(--space-3xl)', border: '1px solid var(--border)', maxWidth: '600px'}}>
            <div style={{color: 'var(--green)', display: 'flex', justifyContent: 'center', marginBottom: '1.5rem'}}>
              <CheckCircle size={80} />
            </div>
            <h1 style={{fontFamily: 'var(--font-heading)', color: 'var(--text-heading)', marginBottom: '1rem'}}>Order Confirmed!</h1>
            <p style={{color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem'}}>
              Thank you for shopping with GlowBasket. Your order has been placed and is being processed. 
              We've sent a confirmation email to {currentUser?.email}.
            </p>
            <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
              <button className="btn btn-outline" onClick={() => navigate('/orders')}>View Orders</button>
              <button className="btn btn-primary" onClick={() => navigate('/shop')}>Continue Shopping</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-layout bg-soft">
      <div className="container section-sm">
        <div className="checkout-header mb-2xl">
          <h1 className="page-title">Checkout</h1>
          <div className="checkout-steps">
            <span className={`step-indicator ${step >= 1 ? 'active' : ''}`}>1. Delivery</span>
            <span className="step-line"></span>
            <span className={`step-indicator ${step >= 2 ? 'active' : ''}`}>2. Payment</span>
          </div>
        </div>

        <div className="cart-layout">
          {/* Main Checkout Form */}
          <div className="checkout-main">
            {step === 1 && (
              <div className="checkout-card fade-in">
                <h2>Delivery Details</h2>
                <form onSubmit={handleDeliverySubmit}>
                  <div className="form-row">
                    <div className="form-group flex-1">
                      <label className="form-label">First Name</label>
                      <input type="text" name="firstName" className="form-input" value={address.firstName} onChange={handleAddressChange} required />
                    </div>
                    <div className="form-group flex-1">
                      <label className="form-label">Last Name</label>
                      <input type="text" name="lastName" className="form-input" value={address.lastName} onChange={handleAddressChange} required />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" name="phone" className="form-input" value={address.phone} onChange={handleAddressChange} required />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Street Address</label>
                    <input type="text" name="street" className="form-input" value={address.street} onChange={handleAddressChange} required />
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group flex-2">
                      <label className="form-label">City</label>
                      <input type="text" name="city" className="form-input" value={address.city} onChange={handleAddressChange} required />
                    </div>
                    <div className="form-group flex-1">
                      <label className="form-label">State</label>
                      <input type="text" name="state" className="form-input" value={address.state} onChange={handleAddressChange} required />
                    </div>
                    <div className="form-group flex-1">
                      <label className="form-label">ZIP Code</label>
                      <input type="text" name="zipCode" className="form-input" value={address.zipCode} onChange={handleAddressChange} required />
                    </div>
                  </div>
                  
                  <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-md)'}}>
                    <button type="submit" className="btn btn-primary btn-lg">
                      Continue to Payment
                      <ArrowRight size={18} style={{marginLeft: '8px'}} />
                    </button>
                  </div>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="checkout-card fade-in">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)'}}>
                  <h2 style={{margin: 0}}>Payment Method</h2>
                  <button className="btn btn-ghost btn-sm" onClick={() => setStep(1)}>
                    <ArrowLeft size={14} style={{marginRight: '6px'}} />
                    Edit Delivery
                  </button>
                </div>
                
                <form onSubmit={handlePlaceOrder}>
                  <div className="payment-options">
                    <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                      <div className="payment-option-content">
                        <span className="payment-title">Credit / Debit Card</span>
                        <div className="payment-icons"><CreditCard size={20} /></div>
                      </div>
                    </label>
                    
                    {paymentMethod === 'card' && (
                      <div className="card-form slide-down">
                        <div className="form-group">
                          <input type="text" className="form-input" placeholder="Card Number" required />
                        </div>
                        <div className="form-row">
                          <div className="form-group flex-1"><input type="text" className="form-input" placeholder="MM/YY" required /></div>
                          <div className="form-group flex-1"><input type="text" className="form-input" placeholder="CVV" required /></div>
                        </div>
                        <div className="form-group">
                          <input type="text" className="form-input" placeholder="Name on Card" required />
                        </div>
                      </div>
                    )}
                    
                    <label className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                      <div className="payment-option-content">
                        <span className="payment-title">UPI (GPay, PhonePe)</span>
                        <div className="payment-icons"><Smartphone size={20} /></div>
                      </div>
                    </label>

                    {paymentMethod === 'upi' && (
                      <div className="card-form slide-down">
                        <div className="form-group">
                          <input type="text" className="form-input" placeholder="Enter UPI ID (e.g., name@okhdfc)" required />
                        </div>
                      </div>
                    )}
                    
                    <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                      <div className="payment-option-content">
                        <span className="payment-title">Cash on Delivery</span>
                        <div className="payment-icons"><Banknote size={20} /></div>
                      </div>
                    </label>
                  </div>
                  
                  <div style={{marginTop: 'var(--space-xl)'}}>
                    <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading}>
                      {loading ? 'Processing Order...' : `Pay ₹${cartTotal.toLocaleString('en-IN')}`}
                    </button>
                    <p style={{textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 'var(--space-md)'}}>
                      By placing this order, you agree to GlowBasket's Terms of Service and Privacy Policy.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="cart-summary fade-in">
            <h3>In Your Cart</h3>
            <div className="checkout-items-mini mb-lg">
              {cartItems.map(item => {
                const fallbackImage = categoryFallbacks[item.category] || 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800';
                return (
                  <div key={item.id} className="mini-item">
                    <div className="mini-item-img">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = fallbackImage;
                        }}
                      />
                    </div>
                    <div className="mini-item-info">
                      <p className="mini-title">{item.title}</p>
                      <div className="mini-controls">
                        <div className="mini-qty-selector">
                          <button 
                            className="mini-qty-btn" 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          ><Minus size={10} /></button>
                          <span className="mini-qty-value">{item.quantity}</span>
                          <button 
                            className="mini-qty-btn" 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          ><Plus size={10} /></button>
                        </div>
                        <button 
                          className="mini-remove-btn"
                          onClick={() => removeFromCart(item.id)}
                          title="Remove item"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                    <div className="mini-item-price">
                      ₹{(item.discount ? item.price * (1 - item.discount / 100) * item.quantity : item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
