import React from 'react';
import { Award, Heart, CalendarRange } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { id: 1, icon: <Heart size={22} />, title: 'Passionate Care', desc: 'We design every single travel itinerary with the same love and detail as our very own vacations.' },
    { id: 2, icon: <Award size={22} />, title: 'Quality Standards', desc: 'From five-star stays to local guides, we vet every travel supplier to guarantee top-tier luxury.' },
    { id: 3, icon: <CalendarRange size={22} />, title: 'Responsible Tourism', desc: 'We support local communities and protect natural ecologies to maintain travel heritage.' }
  ];

  return (
    <section className="section" style={{ paddingTop: '160px' }}>
      <div className="container">
        <span className="section-subtitle">About Us</span>
        <h1 className="section-title" style={{ marginBottom: '60px' }}>Our Mission: Exploring Differently</h1>

        {/* History / Intro row */}
        <div className="about-history-section">
          <div>
            <h2 className="about-history-title">Crafting Perfect Travel Experiences Since 2018</h2>
            <p className="about-history-text" style={{ marginBottom: '20px' }}>
              Wanderly was born out of a simple, powerful realization: travelers don't just want sightseeing itineraries—they want authentic connections, effortless logistics, and memorable getaways.
            </p>
            <p className="about-history-text">
              Over the last eight years, we have evolved from a boutique destination planner in New York to a global travel platform trusted by over 10,000 happy travelers. Our network extends to 45 countries, ensuring local safety, verified amenities, and unique paths in every corner of the world.
            </p>
          </div>
          <div className="about-history-img">
            <img src="/images/cappadocia_why_us.png" alt="Wanderly Travel Journey" />
          </div>
        </div>

        {/* Values Grid */}
        <h2 className="tour-section-title" style={{ textAlign: 'center', marginBottom: '32px' }}>Our Core Values</h2>
        <div className="experiences-grid">
          {values.map((val) => (
            <div key={val.id} className="experience-card" style={{ padding: '32px' }}>
              <div className="exp-top-part" style={{ marginBottom: 0 }}>
                <div className="exp-icon-box">
                  {val.icon}
                </div>
                <h3 className="exp-title">{val.title}</h3>
                <p className="exp-desc">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
