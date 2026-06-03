import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';

const packagesData = [
  {
    id: 1,
    title: 'Romantic Getaway',
    days: '5 Days Trip',
    price: '₹66,317',
    image: '/images/romantic_beach.png'
  },
  {
    id: 2,
    title: 'Family Vacation',
    days: '6 Days Trip',
    price: '₹99,517',
    image: '/images/family_beach.png'
  },
  {
    id: 3,
    title: 'Luxury Escape',
    days: '5 Days Trip',
    price: '₹1,24,417',
    image: '/images/luxury_resort.png'
  }
];

export default function HolidayPackages({ onSelectPackage }) {
  return (
    <section id="packages" className="section section-bg">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-subtitle">Explore Packages</span>
            <h2 className="section-title">Best Holiday Packages For You</h2>
          </div>
          <button 
            onClick={() => onSelectPackage && onSelectPackage(null)} 
            className="view-all-link"
            style={{ border: 'none', background: 'none', cursor: 'pointer' }}
          >
            View All Packages <ArrowRight size={16} />
          </button>
        </div>

        <div className="packages-grid">
          {packagesData.map((pkg) => (
            <article key={pkg.id} className="package-card" style={{ cursor: 'pointer' }} onClick={() => onSelectPackage && onSelectPackage(pkg.id)}>
              <div className="package-img-container">
                <img src={pkg.image} alt={pkg.title} loading="lazy" />
              </div>
              
              <div className="package-content">
                <h3 className="package-title">{pkg.title}</h3>
                <span className="package-days">{pkg.days}</span>
                
                <div className="package-footer">
                  <div className="package-price-wrap">
                    <span className="package-price-label">From</span>
                    <span className="package-price-val">{pkg.price}</span>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPackage && onSelectPackage(pkg.id);
                    }} 
                    className="package-arrow" 
                    aria-label={`View ${pkg.title} details`}
                  >
                    <ChevronRight size={20} />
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
