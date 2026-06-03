import React from 'react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const handleNav = (page) => {
    if (onNavigate) {
      onNavigate(page);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-top">
          {/* Column 1: Brand Info */}
          <div className="footer-brand">
            <button onClick={() => handleNav('home')} className="footer-brand-logo" style={{ border: 'none', background: 'none', padding: 0, textAlign: 'left', cursor: 'pointer' }}>
              <Send size={22} style={{ transform: 'rotate(-30deg)' }} />
              Wanderly<span>.</span>
            </button>
            <p className="footer-brand-desc">
              We help you discover breathtaking destinations, handpicked experiences, and unforgettable journeys tailored just for you.
            </p>
            <div className="social-links">
              <a href="#" className="social-btn" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="social-btn" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="social-btn" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </a>
              <a href="#" className="social-btn" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" className="social-btn" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-menu">
              <li><button onClick={() => handleNav('home')} className="footer-menu-link" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', textAlign: 'left', padding: 0 }}>Home</button></li>
              <li><button onClick={() => handleNav('destinations')} className="footer-menu-link" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', textAlign: 'left', padding: 0 }}>Destinations</button></li>
              <li><button onClick={() => handleNav('tours')} className="footer-menu-link" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', textAlign: 'left', padding: 0 }}>Tour Packages</button></li>
              <li><button onClick={() => handleNav('blog')} className="footer-menu-link" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', textAlign: 'left', padding: 0 }}>Stories & Tips</button></li>
              <li><button onClick={() => handleNav('about')} className="footer-menu-link" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', textAlign: 'left', padding: 0 }}>About Us</button></li>
              <li><button onClick={() => handleNav('contact')} className="footer-menu-link" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', textAlign: 'left', padding: 0 }}>Contact Us</button></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="footer-col-title">Support</h3>
            <ul className="footer-menu">
              <li><a href="#" className="footer-menu-link">FAQs</a></li>
              <li><a href="#" className="footer-menu-link">Booking Info</a></li>
              <li><a href="#" className="footer-menu-link">Payment Options</a></li>
              <li><a href="#" className="footer-menu-link">Terms & Conditions</a></li>
              <li><a href="#" className="footer-menu-link">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="footer-col-title">Contact Us</h3>
            <div className="footer-contacts">
              <a href="tel:+919618344086" className="contact-item" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <Phone size={18} />
                <span className="contact-text" style={{ transition: 'color 0.2s ease' }}>+91 9618344086</span>
              </a>
              <a href="mailto:zynrova@gmail.com" className="contact-item" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <Mail size={18} />
                <span className="contact-text" style={{ transition: 'color 0.2s ease' }}>zynrova@gmail.com</span>
              </a>
              <a href="https://maps.google.com/?q=C162,+1st+Phase+Allwyn+Colony,+Kukatpally,+Hyderabad,+500072" target="_blank" rel="noopener noreferrer" className="contact-item" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={18} />
                <span className="contact-text" style={{ transition: 'color 0.2s ease' }}>C162, 1st Phase Allwyn Colony,<br />Kukatpally, Hyderabad, 500072</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom copyright & links */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Wanderly. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Privacy Policy</a>
            <a href="#" className="footer-bottom-link">Terms of Service</a>
            <a href="#" className="footer-bottom-link">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
