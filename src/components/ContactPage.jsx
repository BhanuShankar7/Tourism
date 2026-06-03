import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      alert('Please fill out all required fields.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  return (
    <section className="section" style={{ paddingTop: '160px' }}>
      <div className="container">
        <span className="section-subtitle">Get In Touch</span>
        <h1 className="section-title" style={{ marginBottom: '8px' }}>Contact Our Travel Experts</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '520px', margin: '0 auto 48px auto', textAlign: 'center' }}>
          Have questions about a holiday package or want a customized travel itinerary? Drop us a message, and our local experts will guide you.
        </p>

        <div className="contact-layout-grid">
          {/* Left Details Panel */}
          <div className="contact-details-box">
            <h3 className="timeline-title" style={{ fontSize: '18px', marginBottom: '8px' }}>Contact Information</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              Reach out via call, email, or visit our headquarters. We are available 24/7 for active travel emergencies.
            </p>

            <div className="contact-info-list">
              <div className="contact-detail-card">
                <div className="contact-detail-icon"><Phone size={18} /></div>
                <div>
                  <div className="contact-detail-title">Call Us</div>
                  <div className="contact-detail-desc">+1 234 567 8900</div>
                </div>
              </div>
              <div className="contact-detail-card">
                <div className="contact-detail-icon"><Mail size={18} /></div>
                <div>
                  <div className="contact-detail-title">Email Us</div>
                  <div className="contact-detail-desc">hello@wanderly.com</div>
                </div>
              </div>
              <div className="contact-detail-card">
                <div className="contact-detail-icon"><MapPin size={18} /></div>
                <div>
                  <div className="contact-detail-title">Headquarters</div>
                  <div className="contact-detail-desc">123 Travel Avenue, New York, NY 10001</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="contact-form-card">
            <h3 className="contact-form-title">Send Us a Message</h3>
            
            <form onSubmit={handleFormSubmit}>
              {isSuccess && (
                <div className="form-success-alert">
                  Message Sent! We will get back to you within 24 hours.
                </div>
              )}

              <div className="contact-form-row">
                <div className="contact-form-field">
                  <label className="booking-field-label">First Name *</label>
                  <input 
                    type="text" 
                    name="firstName"
                    className="booking-form-input" 
                    placeholder="John" 
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="contact-form-field">
                  <label className="booking-field-label">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    className="booking-form-input" 
                    placeholder="Doe" 
                    value={formData.lastName}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="contact-form-field">
                <label className="booking-field-label">Email Address *</label>
                <input 
                  type="email" 
                  name="email"
                  className="booking-form-input" 
                  placeholder="john.doe@example.com" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="contact-form-field">
                <label className="booking-field-label">Message *</label>
                <textarea 
                  name="message"
                  className="contact-textarea" 
                  placeholder="Tell us about your travel plans..." 
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
