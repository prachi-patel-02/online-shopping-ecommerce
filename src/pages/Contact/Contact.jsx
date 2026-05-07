import { useState } from 'react';
import { User, Phone, Mail, Send } from 'lucide-react';
import { toast } from '../../components/Toast/Toast';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Your message has been sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="page-layout bg-soft">
      <div className="container section-sm">
        <div className="section-header fade-in-up">
          <span className="section-tag">Get in touch</span>
          <h2>Contact Us</h2>
          <p>Have a question or need assistance? We're here to help.</p>
        </div>

        <div className="contact-layout">
          {/* Contact Info Cards */}
          <div className="contact-info-container fade-in">
            <div className="contact-card">
              <div className="contact-icon"><User size={24} /></div>
              <h3>GlowBasket Support</h3>
              <p>Customer Service Representative</p>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon"><Phone size={24} /></div>
              <h3>Call / WhatsApp</h3>
              <p><a href="tel:+918320718564" className="contact-link">+91 83207 18564</a></p>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon"><Mail size={24} /></div>
              <h3>Email</h3>
              <p><a href="mailto:support@glowbasket.com" className="contact-link">support@glowbasket.com</a></p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container fade-in-up">
            <div className="checkout-card">
              <h2 style={{marginBottom: 'var(--space-md)'}}>Send a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group flex-1">
                    <label className="form-label">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      className="form-input" 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                  <div className="form-group flex-1">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      className="form-input" 
                      placeholder="john@example.com" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    className="form-input" 
                    placeholder="How can we help?" 
                    value={formData.subject}
                    onChange={handleChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea 
                    name="message"
                    className="form-input" 
                    rows="5" 
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary btn-lg mt-md" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
