import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactPage({ isSection = false }) {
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
    <>
      {/* Contact Page Hero Section */}
      {!isSection && (
        <section className="contact-hero">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">Contact us</h1>
            <p className="contact-hero-quote">
              "To travel is to live. Let us help you design your next unforgettable adventure."
            </p>
          </div>
        </section>
      )}

      {/* Main Grid Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0' }}>
        <div className="container">
          <div className="contact-layout-grid">

            {/* Left Side: Contact Details Card */}
            <div className="contact-details-box" style={{ padding: '40px', boxShadow: 'var(--shadow-premium)', border: '1px solid var(--border-card)', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', height: 'fit-content' }}>
              <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--primary)', marginBottom: '12px' }}>Contact Information</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px', lineHeight: '1.6' }}>
                Have questions about our destinations, custom tour packages, or itineraries? Get in touch with our travel experts directly. We are available 24/7.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <a href="tel:+919618344086" className="contact-link-item">
                  <div className="contact-detail-icon" style={{ borderRadius: '50%', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background-color 0.2s ease, color 0.2s ease' }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary)', marginBottom: '4px' }}>Call Us</h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>+91 9618344086</p>
                  </div>
                </a>

                <a href="mailto:zynrova@gmail.com" className="contact-link-item">
                  <div className="contact-detail-icon" style={{ borderRadius: '50%', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background-color 0.2s ease, color 0.2s ease' }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary)', marginBottom: '4px' }}>Email Us</h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>zynrova@gmail.com</p>
                  </div>
                </a>

                <a href="https://maps.google.com/?q=C162,+1st+Phase+Allwyn+Colony,+Kukatpally,+Hyderabad,+500072" target="_blank" rel="noopener noreferrer" className="contact-link-item">
                  <div className="contact-detail-icon" style={{ borderRadius: '50%', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background-color 0.2s ease, color 0.2s ease' }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary)', marginBottom: '4px' }}>Visit Us</h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500', lineHeight: '1.4' }}>
                      C162, 1st Phase Allwyn Colony,<br />
                      Kukatpally, Hyderabad, 500072
                    </p>
                  </div>
                </a>
              </div>
            </div>
            
            {/* Right Side: Inquiry Form */}
            <div className="contact-form-card" style={{ boxShadow: 'var(--shadow-premium)', padding: '48px', border: '1px solid var(--border-card)', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
              <h2 className="contact-form-title" style={{ fontSize: '26px', fontWeight: '800', marginBottom: '8px', color: 'var(--primary)' }}>Send Us a Message</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '32px' }}>
                Fill out the form below and our dedicated travel experts will get in touch with you within 24 hours to help plan your dream vacation.
              </p>
              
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

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px', padding: '16px' }}>
                  {isSubmitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
