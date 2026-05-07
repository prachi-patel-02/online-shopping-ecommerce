import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, CheckCircle } from 'lucide-react';
import { findUserByEmail, resetPassword } from '../../utils/authHelpers';
import { toast } from '../../components/Toast/Toast';
import '../Login/Auth.css';

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const user = findUserByEmail(email);
      if (user) {
        setStep(2);
        toast.info("Account found. Enter a new password.");
      } else {
        toast.error("No account found with this email.");
      }
      setLoading(false);
    }, 800); // Simulate network delay
  };

  const handlePasswordReset = (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      const response = resetPassword(email, newPassword);
      if (response.success) {
        setStep(3);
        toast.success(response.message);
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
          {step === 1 && (
            <>
              <div className="auth-header">
                <h2>Reset Password</h2>
                <p>Enter your email address to reset your password.</p>
              </div>

              <form onSubmit={handleEmailSubmit} className="auth-form">
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <Mail size={18} />
                    </span>
                    <input 
                      type="email" 
                      className="form-input" 
                      placeholder="hello@example.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required 
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-full mt-2" disabled={loading}>
                  {loading ? 'Checking...' : 'Continue'}
                </button>
              </form>
            </>
          )}

          {step === 2 && (
            <div className="fade-in-up">
              <div className="auth-header">
                <h2>New Password</h2>
                <p>Create a new password for {email}</p>
              </div>

              <form onSubmit={handlePasswordReset} className="auth-form">
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <Lock size={18} />
                    </span>
                    <input 
                      type="password" 
                      className="form-input" 
                      placeholder="••••••••" 
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required 
                    />
                  </div>
                  <p className="form-hint">Must be at least 6 characters.</p>
                </div>

                <button type="submit" className="btn btn-primary btn-full mt-2" disabled={loading}>
                  {loading ? 'Resetting...' : 'Reset Password'}
                </button>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="text-center fade-in-up">
              <div style={{color: 'var(--green)', display: 'flex', justifyContent: 'center', marginBottom: '1.5rem'}}>
                <CheckCircle size={64} />
              </div>
              <h2>Password Reset!</h2>
              <p style={{color: 'var(--text-secondary)', marginBottom: '2rem'}}>
                Your password has been successfully reset. You can now login with your new password.
              </p>
              <Link to="/login" className="btn btn-primary btn-full">Return to Login</Link>
            </div>
          )}

          {step < 3 && (
            <p className="auth-footer-text">
              Remembered your password? <Link to="/login" className="auth-link font-semibold">Sign In</Link>
            </p>
          )}
        </div>

        {/* Right Side: Visual */}
        <div className="auth-visual-section">
          <div className="auth-visual-overlay"></div>
          <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=800" alt="Secure Authentication" />
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
