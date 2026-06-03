import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const testimonialsData = [
  {
    id: 1,
    quote: "Wanderly made our honeymoon absolutely perfect! Every detail was planned so well. Highly recommended!",
    name: "Sarah & James",
    location: "United States",
    avatar: "/images/avatar_couple.png"
  },
  {
    id: 2,
    quote: "Booking our family vacation was so smooth. The expert guides were fantastic, and the kids loved every single moment!",
    name: "Emily & David",
    location: "Canada",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 3,
    quote: "The luxury escape package in Maldives was breathtaking. Everything from transport to accommodation was top-notch. Will book again!",
    name: "Marcus Chen",
    location: "Singapore",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <section className="section section-bg testimonials-section">
      <div className="container testimonial-container">
        <span className="section-subtitle">Travelers Love Us</span>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>What Our Travelers Say About Us</h2>

        <div className="testimonial-card-slide">
          <Quote className="quote-icon-top" size={48} />
          
          <blockquote className="testimonial-text">
            “{testimonialsData[activeIndex].quote}”
          </blockquote>

          <div className="testimonial-user">
            <img 
              className="testimonial-avatar" 
              src={testimonialsData[activeIndex].avatar} 
              alt={testimonialsData[activeIndex].name} 
            />
            <div className="user-details">
              <div className="user-name">{testimonialsData[activeIndex].name}</div>
              <div className="user-location">{testimonialsData[activeIndex].location}</div>
            </div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="testimonial-dots">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              className={`dot-btn ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
