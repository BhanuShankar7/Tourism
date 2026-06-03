import React, { useState, useEffect } from 'react';
import { Send, Menu, X } from 'lucide-react';

export default function Navbar({ onNavigate, currentPage }) {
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

  const handleLinkClick = (page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-header ${isSticky ? 'sticky' : ''}`}>
      <div className="container navbar-container">
        <button onClick={() => handleLinkClick('home')} className="logo-wrapper" style={{ border: 'none', background: 'none', padding: 0, textAlign: 'left', cursor: 'pointer' }}>
          <div className="logo-main">
            <Send className="logo-icon" size={22} style={{ transform: 'rotate(-30deg)' }} />
            Wanderly<span>.</span>
          </div>
          <span className="logo-tagline">Explore. Dream. Discover.</span>
        </button>

        {/* Desktop Nav Menu */}
        <nav>
          <ul className="nav-menu">
            <li>
              <button 
                onClick={() => handleLinkClick('home')} 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                style={{ border: 'none', background: 'none', cursor: 'pointer' }}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('destinations')} 
                className={`nav-link ${currentPage === 'destinations' ? 'active' : ''}`}
                style={{ border: 'none', background: 'none', cursor: 'pointer' }}
              >
                Destinations
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('tours')} 
                className={`nav-link ${currentPage === 'tours' ? 'active' : ''}`}
                style={{ border: 'none', background: 'none', cursor: 'pointer' }}
              >
                Tour Packages
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('blog')} 
                className={`nav-link ${currentPage === 'blog' ? 'active' : ''}`}
                style={{ border: 'none', background: 'none', cursor: 'pointer' }}
              >
                Stories & Tips
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('about')} 
                className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                style={{ border: 'none', background: 'none', cursor: 'pointer' }}
              >
                About Us
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('contact')} 
                className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
                style={{ border: 'none', background: 'none', cursor: 'pointer' }}
              >
                Contact Us
              </button>
            </li>
          </ul>
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          <button onClick={() => handleLinkClick('tours')} className="btn-primary nav-book-btn" style={{ padding: '10px 22px' }}>
            Book Now &rarr;
          </button>
          <button 
            className="hamburger" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            style={{ cursor: 'pointer' }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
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
          <button onClick={() => handleLinkClick('home')} className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} style={{ border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>Home</button>
          <button onClick={() => handleLinkClick('destinations')} className={`nav-link ${currentPage === 'destinations' ? 'active' : ''}`} style={{ border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>Destinations</button>
          <button onClick={() => handleLinkClick('tours')} className={`nav-link ${currentPage === 'tours' ? 'active' : ''}`} style={{ border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>Tour Packages</button>
          <button onClick={() => handleLinkClick('blog')} className={`nav-link ${currentPage === 'blog' ? 'active' : ''}`} style={{ border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>Stories & Tips</button>
          <button onClick={() => handleLinkClick('about')} className={`nav-link ${currentPage === 'about' ? 'active' : ''}`} style={{ border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>About Us</button>
          <button onClick={() => handleLinkClick('contact')} className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`} style={{ border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>Contact Us</button>
          <button onClick={() => handleLinkClick('tours')} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Book Now &rarr;
          </button>
        </div>
      )}
    </header>
  );
}
