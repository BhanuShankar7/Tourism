import React, { useState } from 'react';
import { Compass, Calendar, Users, ArrowRight, ShieldCheck, HeartHandshake, Smile, Star } from 'lucide-react';

export default function Hero({ onSearch }) {
  const [destination, setDestination] = useState('Any Destination');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [travelers, setTravelers] = useState('2 Travelers');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ destination, checkIn, checkOut, travelers });
    } else {
      alert(`Searching for trips to ${destination} for ${travelers}.`);
    }
  };

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Text & Content */}
          <div className="hero-content">

            
            <h1 className="hero-title">
              Explore the World.
              <span className="italic">Create Memories.</span>
            </h1>
            
            <p className="hero-description">
              Discover breathtaking destinations, handpicked experiences, and unforgettable journeys tailored just for you.
            </p>
            
            <div className="hero-ctas">
              <a href="#destinations" className="btn-primary">
                Explore Destinations <ArrowRight size={16} />
              </a>
            </div>

            {/* Core Trust Badges */}
            <div className="hero-trust-bullets">
              <div className="trust-item">
                <HeartHandshake size={18} />
                <span>24/7 Support</span>
              </div>
              <div className="trust-item">
                <ShieldCheck size={18} />
                <span>Best Price Guarantee</span>
              </div>
              <div className="trust-item">
                <Smile size={18} />
                <span>Trusted by Travelers</span>
              </div>
            </div>

            {/* Social Proof */}
            <div className="hero-social-proof">
              <div className="avatar-stack">
                <img src="/images/avatar_couple.png" alt="Traveler 1" />
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Traveler 2" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Traveler 3" />
                <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80" alt="Traveler 4" />
              </div>
              <div className="proof-info">
                <span className="proof-count">10K+ Happy Travelers</span>
                <span className="proof-label">★ 4.8 Rating (2.4k reviews)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image & Overlay Card */}
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <img src="/images/hero_santorini.png" alt="Santorini Travel Banner" />
            </div>

            {/* Floating Bali Card */}
            <div className="floating-overlay-card">
              <img className="floating-card-img" src="/images/bali_island.png" alt="Bali Beach" />
              <div className="floating-card-title">Bali, Indonesia</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 'bold' }}>
                <Star size={12} fill="#f59e0b" color="#f59e0b" /> 4.8
              </div>
              <div className="floating-card-meta">
                <span className="floating-card-days">7 Days Trip</span>
                <span className="floating-card-price">From $899</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Widget Container */}
      <div className="booking-widget-wrapper">
        <div className="container">
          <form className="booking-widget" onSubmit={handleSubmit}>
            <div className="widget-item">
              <div className="widget-icon">
                <Compass size={20} />
              </div>
              <div className="widget-info">
                <label className="widget-label">Where to?</label>
                <select 
                  className="widget-value-select" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="Any Destination">Any Destination</option>
                  <option value="Santorini, Greece">Santorini, Greece</option>
                  <option value="Maldives">Maldives</option>
                  <option value="Swiss Alps">Swiss Alps</option>
                  <option value="Bali, Indonesia">Bali, Indonesia</option>
                </select>
              </div>
            </div>

            <div className="widget-item">
              <div className="widget-icon">
                <Calendar size={20} />
              </div>
              <div className="widget-info">
                <label className="widget-label">Check In</label>
                <input 
                  type="date" 
                  className="widget-input"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
            </div>

            <div className="widget-item">
              <div className="widget-icon">
                <Calendar size={20} />
              </div>
              <div className="widget-info">
                <label className="widget-label">Check Out</label>
                <input 
                  type="date" 
                  className="widget-input"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            <div className="widget-item">
              <div className="widget-icon">
                <Users size={20} />
              </div>
              <div className="widget-info">
                <label className="widget-label">Travelers</label>
                <select 
                  className="widget-value-select"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                >
                  <option value="1 Traveler">1 Traveler</option>
                  <option value="2 Travelers">2 Travelers</option>
                  <option value="3-4 Travelers">3-4 Travelers</option>
                  <option value="5+ Travelers">5+ Travelers</option>
                </select>
              </div>
            </div>

            <button type="submit" className="widget-submit-btn" aria-label="Search trips">
              <ArrowRight size={24} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
