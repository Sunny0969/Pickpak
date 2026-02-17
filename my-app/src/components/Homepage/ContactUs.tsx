import { useState } from 'react';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    date: '',
    requirements: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <section className="contactus-section">
      <div className="contactus-heading" style={{ textAlign: 'center', marginBottom: '40px' }}>
  <h1 style={{ fontSize: '2.5rem', fontWeight: '700' }}>
    Get in Touch with <span style={{ color: '#2563EB' }}>Pick Pack Pro</span>
  </h1>
</div>

      <div className="contactus-container">
        <div className="contactus-content">
          {/* Left Side - Contact Information Cards */}
          <div className="contactus-info-cards">
            {/* Phone Support Card */}
            <div className="info-card">
              <div className="info-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3 className="info-title">Phone Support</h3>
              <div className="info-content">
                <div className="info-item">
                  <span className="info-label">International</span>
                  <span className="info-value">+44 20 1234 5678</span>
                </div>
                <div className="info-item">
                  <span className="info-label">UK/Europe</span>
                  <span className="info-value">+44 800 123 4567</span>
                </div>
              </div>
            </div>

            {/* Email Support Card */}
            <div className="info-card">
              <div className="info-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3 className="info-title">Email Support</h3>
              <div className="info-content">
                <div className="info-item">
                  <span className="info-label">General Inquiries</span>
                  <span className="info-value">info@pickpackpro.com</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Sales & Support</span>
                  <span className="info-value">support@pickpackpro.com</span>
                </div>
              </div>
            </div>

            {/* Office Hours Card */}
            <div className="info-card">
              <div className="info-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3 className="info-title">Office Hours</h3>
              <div className="info-content">
                <div className="info-item">
                  <span className="info-label">UK Time (GMT)</span>
                  <span className="info-value">Mon-Fri: 9AM-6PM</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Weekend</span>
                  <span className="info-value">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="contactus-form-wrapper">
            <div className="form-header">
              <h2 className="form-title">Get a Quote</h2>
              <p className="form-subtitle">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>
            </div>

            <form className="contactus-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+44 0000 000000"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company">Company Name *</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    placeholder="Your company name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="requirements">Additional Requirements</label>
                <textarea
                  id="requirements"
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your fulfillment needs, order volume, or any specific requirements..."
                />
              </div>

              <button type="submit" className="submit-btn">
                Get a Quote
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
