import React, { useState, useEffect } from 'react';
import { Send, Globe, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-header ${isSticky ? 'sticky' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo-wrapper">
          <div className="logo-main">
            <Send className="logo-icon" size={22} style={{ transform: 'rotate(-30deg)' }} />
            Wanderly<span>.</span>
          </div>
          <span className="logo-tagline">Explore. Dream. Discover.</span>
        </a>

        {/* Desktop Nav Menu */}
        <nav>
          <ul className="nav-menu">
            <li><a href="#" className="nav-link active">Home</a></li>
            <li><a href="#destinations" className="nav-link">Destinations</a></li>
            <li><a href="#packages" className="nav-link">Tours</a></li>
            <li><a href="#stories" className="nav-link">Travel Guide</a></li>
            <li><a href="#why-choose-us" className="nav-link">About Us</a></li>
          </ul>
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          <button className="lang-toggle" aria-label="Toggle language">
            <Globe size={18} />
          </button>
          <button className="btn-primary" style={{ padding: '10px 22px' }}>
            Book Now &rarr;
          </button>
          <button 
            className="hamburger" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu (Optional dynamic overlay style) */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" style={{
          position: 'fixed',
          top: '80px',
          left: 0,
          width: '100%',
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
          padding: '24px',
          zIndex: 99,
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          borderBottom: '1px solid #e2e8f0'
        }}>
          <a href="#" className="nav-link active" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#destinations" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Destinations</a>
          <a href="#packages" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Tours</a>
          <a href="#stories" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Travel Guide</a>
          <a href="#why-choose-us" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Book Now &rarr;
          </button>
        </div>
      )}
    </header>
  );
}
