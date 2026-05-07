import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { registerUser, validateName, validateEmail, validatePassword, validateConfirmPassword } from '../../utils/authHelpers';
import { toast } from '../../components/Toast/Toast';
import '../Login/Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error as user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.password, formData.confirmPassword)
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some(err => err !== null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    setTimeout(() => {
      const response = registerUser(formData);
      
      if (response.success) {
        login(response.user);
        toast.success(response.message);
        navigate('/');
      } else {
        toast.error(response.message);
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-container">
        {/* Left Side: Form */}
        <div className="auth-form-section">
          <div className="auth-header">
            <h2>Create Account</h2>
            <p>Join GlowBasket to start shopping beautifully.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">
                   <User size={18} />
                </span>
                <input 
                  type="text" 
                  name="name"
                  className={`form-input ${errors.name ? 'error' : ''}`} 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Mail size={18} />
                </span>
                <input 
                  type="email" 
                  name="email"
                  className={`form-input ${errors.email ? 'error' : ''}`} 
                  placeholder="hello@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Lock size={18} />
                </span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password"
                  className={`form-input ${errors.password ? 'error' : ''}`} 
                  placeholder="••••••••" 
                  value={formData.password}
                  onChange={handleChange}
                />
                <button 
                  type="button" 
                  className="input-icon-right"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Lock size={18} />
                </span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="confirmPassword"
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`} 
                  placeholder="••••••••" 
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>
              {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-full mt-2" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <p className="auth-footer-text">
            Already have an account? <Link to="/login" className="auth-link font-semibold">Sign In</Link>
          </p>
        </div>

        {/* Right Side: Visual */}
        <div className="auth-visual-section">
          <div className="auth-visual-content">
            <h2>Start Your Journey</h2>
            <p>Join thousands of happy customers shopping premium quality products.</p>
          </div>
          <div className="auth-visual-overlay"></div>
          <img src="https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?auto=format&fit=crop&q=80&w=800" alt="Jewellery" />
        </div>
      </div>
    </div>
  );
};

export default Signup;
