import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, FileText, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getUserOrders } from '../../utils/localStorageHelpers';
import './Orders.css';

const Orders = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (currentUser) {
      setOrders(getUserOrders(currentUser.id));
    }
  }, [currentUser]);

  const formatDate = (isoString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(isoString).toLocaleDateString(undefined, options);
  };

  if (orders.length === 0) {
    return (
      <div className="page-layout bg-soft">
        <div className="container section-sm">
          <div className="empty-state fade-in bg-card" style={{borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)'}}>
            <div className="empty-icon"><ShoppingBag size={64} /></div>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders with us yet.</p>
            <Link to="/shop" className="btn btn-primary mt-2">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-layout bg-soft">
      <div className="container section-sm">
        <h1 className="page-title mb-2xl fade-in-up">My Orders</h1>
        
        <div className="orders-list">
          {orders.map((order, index) => (
            <div key={order.id} className="order-card fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="order-header">
                <div className="order-header-info">
                  <div className="order-id">
                    <Package size={16} style={{marginRight: '8px', color: 'var(--primary)'}} />
                    <span className="label">Order ID:</span>
                    <span className="value">{order.id}</span>
                  </div>
                  <div className="order-date">
                    <span className="label">Placed on:</span>
                    <span className="value">{formatDate(order.date)}</span>
                  </div>
                </div>
                
                <div className="order-status-badge">
                  {order.status}
                </div>
              </div>
              
              <div className="order-items-scroll">
                {order.items.map(item => (
                  <div key={item.id} className="order-item-mini">
                    <img src={item.image} alt={item.title} className="order-item-img" />
                    <div className="order-item-details">
                      <p className="order-item-title">{item.title}</p>
                      <p className="order-item-meta">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="order-footer">
                <div className="order-total">
                  <span className="label">Total Amount:</span>
                  <span className="value">₹{order.total.toLocaleString('en-IN')}</span>
                </div>
                <button className="btn btn-outline btn-sm">
                  <FileText size={14} style={{marginRight: '6px'}} />
                  View Invoice
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
