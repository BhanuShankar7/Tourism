import React from 'react';
import { Star } from 'lucide-react';

const destinationsData = [
  {
    id: 1,
    title: 'Santorini, Greece',
    rating: '4.9',
    days: '5 Days Trip',
    price: '₹99,517',
    tag: 'Best Seller',
    image: '/images/hero_santorini.png'
  },
  {
    id: 2,
    title: 'Maldives',
    rating: '4.8',
    days: '4 Days Trip',
    price: '₹87,067',
    tag: 'Trending',
    image: '/images/maldives_bungalows.png'
  },
  {
    id: 3,
    title: 'Swiss Alps',
    rating: '4.9',
    days: '6 Days Trip',
    price: '₹1,07,817',
    tag: 'Adventure',
    image: '/images/swiss_alps.png'
  },
  {
    id: 4,
    title: 'Bali, Indonesia',
    rating: '4.8',
    days: '7 Days Trip',
    price: '₹74,617',
    tag: 'Relaxing',
    image: '/images/bali_island.png'
  }
];

export default function PopularDestinations() {
  return (
    <section id="destinations" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-subtitle">Popular Destinations</span>
            <h2 className="section-title">Handpicked Places Worth Exploring</h2>
          </div>
          <a href="#destinations" className="view-all-link">
            View All Destinations
          </a>
        </div>

        <div 
          className="destinations-scroll-container" 
          style={{
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {destinationsData.map((dest) => (
            <article key={dest.id} className="destination-card">
              <div className="dest-img-container">
                <img src={dest.image} alt={dest.title} loading="lazy" />
                <span className="dest-tag">{dest.tag}</span>
              </div>
              
              <div className="dest-content">
                <div className="dest-meta">
                  <span className="dest-duration">{dest.days}</span>
                  <div className="dest-rating">
                    <Star size={14} fill="#f59e0b" color="#f59e0b" />
                    <span>{dest.rating}</span>
                  </div>
                </div>
                
                <h3 className="dest-title">{dest.title}</h3>
                
                <div className="dest-footer">
                  <div>
                    <div className="dest-price-label">From</div>
                    <div className="dest-price-val">{dest.price}</div>
                  </div>
                  <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px' }}>
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
