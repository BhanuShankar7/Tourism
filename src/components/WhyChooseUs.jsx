import React from 'react';
import { DollarSign, Compass, CalendarCheck, LifeBuoy } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: <DollarSign size={24} />,
      title: 'Best Price Guaranteed',
      desc: 'Get the best deals and save more on your customized packages.'
    },
    {
      id: 2,
      icon: <Compass size={24} />,
      title: 'Expert Guides',
      desc: 'Explore destinations with highly trained and friendly local guides.'
    },
    {
      id: 3,
      icon: <CalendarCheck size={24} />,
      title: 'Easy Booking',
      desc: 'Book flights, accommodations, and custom tours in just a few clicks.'
    },
    {
      id: 4,
      icon: <LifeBuoy size={24} />,
      title: '24/7 Support',
      desc: "Our travel assistance team is here for you, anytime and anywhere."
    }
  ];

  return (
    <section id="why-choose-us" className="section section-bg">
      <div className="container">
        <div className="why-grid">
          {/* Left Column: Text & Feature Grid */}
          <div>
            <span className="section-subtitle">Why Choose Us</span>
            <h2 className="section-title">We Make Your Travel Experience Unique</h2>
            
            <div className="why-features-grid">
              {features.map((feat) => (
                <div key={feat.id} className="feature-box">
                  <div className="feature-icon-wrapper">
                    {feat.icon}
                  </div>
                  <h3 className="feature-box-title">{feat.title}</h3>
                  <p className="feature-box-desc">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: High Quality Feature Image */}
          <div className="why-image-wrapper">
            <div className="why-image-container">
              <img 
                src="/images/cappadocia_why_us.png" 
                alt="Traveler looking at hot air balloons in Cappadocia" 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
