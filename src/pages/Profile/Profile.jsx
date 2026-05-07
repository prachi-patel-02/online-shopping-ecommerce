import { useState } from 'react';
import { ShoppingBag, Heart, Edit2, User, Mail, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { getUserOrders, updateUserProfile } from '../../utils/localStorageHelpers';
import { toast } from '../../components/Toast/Toast';
import './Profile.css';

const Profile = () => {
  const { currentUser, updateSessionUser } = useAuth();
  const { wishlist } = useCart();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: currentUser?.name || '' });
  const [loading, setLoading] = useState(false);

  const ordersCount = currentUser ? getUserOrders(currentUser.id).length : 0;
  const wishlistCount = wishlist.length;

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('Name cannot be empty');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      updateUserProfile(currentUser.id, { name: formData.name });
      updateSessionUser({ name: formData.name });
      setIsEditing(false);
      setLoading(false);
      toast.success('Profile updated successfully');
    }, 600);
  };

  if (!currentUser) return null;

  return (
    <div className="page-layout bg-soft">
      <div className="container section-sm">
        <h1 className="page-title mb-2xl fade-in-up">My Profile</h1>
        
        <div className="profile-layout">
          {/* Profile Card */}
          <div className="profile-card fade-in">
            <div className="profile-header">
              <div className="profile-avatar-large">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <h2>{currentUser.name}</h2>
                <p>{currentUser.email}</p>
                <div className="profile-badges">
                  <span className="badge badge-primary">
                    <Calendar size={12} style={{marginRight: '4px'}} />
                    Member since {new Date(currentUser.createdAt || Date.now()).getFullYear()}
                  </span>
                </div>
              </div>
            </div>

            <div className="profile-stats">
              <div className="stat-box">
                <ShoppingBag size={24} className="stat-icon" />
                <span className="stat-num">{ordersCount}</span>
                <span className="stat-label">Total Orders</span>
              </div>
              <div className="stat-box">
                <Heart size={24} className="stat-icon" />
                <span className="stat-num">{wishlistCount}</span>
                <span className="stat-label">Wishlist Items</span>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="profile-settings fade-in-up">
            <div className="settings-header">
              <h3>Account Details</h3>
              {!isEditing && (
                <button className="btn btn-outline btn-sm" onClick={() => setIsEditing(true)}>
                  <Edit2 size={14} style={{marginRight: '6px'}} />
                  Edit Profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="profile-form fade-in">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="input-wrapper">
                    <span className="input-icon"><User size={18} /></span>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={formData.name}
                      onChange={(e) => setFormData({ name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address (Cannot be changed)</label>
                  <div className="input-wrapper">
                    <span className="input-icon"><Mail size={18} /></span>
                    <input type="email" className="form-input" value={currentUser.email} disabled />
                  </div>
                </div>
                
                <div className="form-actions mt-md">
                  <button type="button" className="btn btn-ghost" onClick={() => {
                    setIsEditing(false);
                    setFormData({ name: currentUser.name });
                  }}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-details fade-in">
                <div className="detail-row">
                  <span className="detail-label">Full Name</span>
                  <span className="detail-value">{currentUser.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email Address</span>
                  <span className="detail-value">{currentUser.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Password</span>
                  <span className="detail-value">••••••••</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
