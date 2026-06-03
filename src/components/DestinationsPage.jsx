import React, { useState } from 'react';
import { Star, Search, Filter } from 'lucide-react';

const destinationsList = [
  {
    id: 1,
    title: 'Santorini, Greece',
    region: 'Europe',
    rating: '4.9',
    days: 5,
    price: 1199,
    tag: 'Best Seller',
    image: '/images/hero_santorini.png'
  },
  {
    id: 2,
    title: 'Maldives',
    region: 'Asia',
    rating: '4.8',
    days: 4,
    price: 1049,
    tag: 'Trending',
    image: '/images/maldives_bungalows.png'
  },
  {
    id: 3,
    title: 'Swiss Alps',
    region: 'Europe',
    rating: '4.9',
    days: 6,
    price: 1299,
    tag: 'Adventure',
    image: '/images/swiss_alps.png'
  },
  {
    id: 4,
    title: 'Bali, Indonesia',
    region: 'Asia',
    rating: '4.8',
    days: 7,
    price: 899,
    tag: 'Relaxing',
    image: '/images/bali_island.png'
  },
  {
    id: 5,
    title: 'Amalfi Coast, Italy',
    region: 'Europe',
    rating: '4.9',
    days: 5,
    price: 999,
    tag: 'Popular',
    image: '/images/coastal_town.png'
  },
  {
    id: 6,
    title: 'Kyoto, Japan',
    region: 'Asia',
    rating: '4.7',
    days: 6,
    price: 1399,
    tag: 'Cultural',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    title: 'Petra, Jordan',
    region: 'Middle East',
    rating: '4.8',
    days: 5,
    price: 1149,
    tag: 'Historic',
    image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    title: 'Sydney, Australia',
    region: 'Oceania',
    rating: '4.6',
    days: 7,
    price: 1499,
    tag: 'Scenic',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80'
  }
];

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');
  const [durationFilter, setDurationFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1600);

  // Filtering Logic
  const filteredDestinations = destinationsList.filter((dest) => {
    const matchesSearch = dest.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = regionFilter === 'All' || dest.region === regionFilter;
    const matchesPrice = dest.price <= maxPrice;
    
    let matchesDuration = true;
    if (durationFilter === 'short') matchesDuration = dest.days <= 4;
    else if (durationFilter === 'medium') matchesDuration = dest.days > 4 && dest.days <= 6;
    else if (durationFilter === 'long') matchesDuration = dest.days > 6;

    return matchesSearch && matchesRegion && matchesPrice && matchesDuration;
  });

  return (
    <section className="section" style={{ paddingTop: '160px' }}>
      <div className="container">
        <span className="section-subtitle">Browse Destinations</span>
        <h1 className="section-title" style={{ marginBottom: '40px' }}>Explore Your Dream Getaway</h1>

        {/* Filter Section */}
        <div className="filter-section">
          <div className="filter-grid">
            {/* Search Input */}
            <div className="filter-group">
              <label className="filter-label">Search Destination</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  className="filter-input" 
                  placeholder="e.g. Santorini, Bali..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: '40px' }}
                />
                <Search size={16} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-light)' }} />
              </div>
            </div>

            {/* Region dropdown */}
            <div className="filter-group">
              <label className="filter-label">Region</label>
              <select 
                className="filter-select"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
              >
                <option value="All">All Regions</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="Middle East">Middle East</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>

            {/* Duration select */}
            <div className="filter-group">
              <label className="filter-label">Duration</label>
              <select 
                className="filter-select"
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
              >
                <option value="All">Any Duration</option>
                <option value="short">1 - 4 Days</option>
                <option value="medium">5 - 6 Days</option>
                <option value="long">7+ Days</option>
              </select>
            </div>

            {/* Price slider */}
            <div className="filter-group">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="filter-label">Max Budget</label>
                <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--accent)' }}>₹{Math.round(maxPrice * 83).toLocaleString('en-IN')}</span>
              </div>
              <input 
                type="range" 
                min="800" 
                max="1600" 
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: '100%', height: '6px', background: 'var(--border-card)', cursor: 'pointer', margin: '14px 0' }}
              />
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredDestinations.length > 0 ? (
          <div className="destinations-grid-container">
            {filteredDestinations.map((dest) => (
              <article key={dest.id} className="destination-card">
                <div className="dest-img-container">
                  <img src={dest.image} alt={dest.title} loading="lazy" />
                  <span className="dest-tag">{dest.tag}</span>
                </div>
                
                <div className="dest-content">
                  <div className="dest-meta">
                    <span className="dest-duration">{dest.days} Days Trip</span>
                    <div className="dest-rating">
                      <Star size={14} fill="#f59e0b" color="#f59e0b" />
                      <span>{dest.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="dest-title">{dest.title}</h3>
                  
                  <div className="dest-footer">
                    <div>
                      <div className="dest-price-label">From</div>
                      <div className="dest-price-val">₹{Math.round(dest.price * 83).toLocaleString('en-IN')}</div>
                    </div>
                    <button className="btn-outline" style={{ padding: '6px 14px', fontSize: '12px' }}>
                      Explore
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-results-message">
            <Filter size={48} style={{ marginBottom: '16px', color: 'var(--text-light)' }} />
            <h3>No Destinations Found</h3>
            <p style={{ fontSize: '14px', marginTop: '8px' }}>Try adjusting your search filters to find available getaways.</p>
          </div>
        )}
      </div>
    </section>
  );
}
