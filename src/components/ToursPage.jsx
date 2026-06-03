import React, { useState } from 'react';
import { Star, CheckCircle, XCircle, Calendar, Users, Shield, Clock, Compass, ArrowLeft } from 'lucide-react';

const toursList = [
  {
    id: 1,
    title: 'Romantic Getaway',
    days: '5 Days Trip',
    price: 66317,
    image: '/images/romantic_beach.png',
    overview: 'Escape with your partner to a tropical sanctuary. Enjoy private candlelit dinners on the beach, relaxing couples spa treatments, and pristine sunsets overlooking turquoise ocean lagoons.',
    rating: '4.9',
    itinerary: [
      { day: 1, title: 'Arrival & Beachside Dinner', desc: 'Arrive at the luxury resort, check in to your ocean-front suite, and finish the evening with a private sunset beach dinner.' },
      { day: 2, title: 'Couples Spa & Wellness', desc: 'Indulge in a premium couples massage followed by aromatherapy baths and organic smoothies at the resort garden pavilion.' },
      { day: 3, title: 'Private Catamaran Cruise', desc: 'Sail across local coral reefs, swim with harmless sea turtles, and enjoy a fresh seafood lunch prepared onboard.' },
      { day: 4, title: 'Sunset Island Explorations', desc: 'Stroll through historical coastal ruins, discover hidden beaches, and watch the sun set over ocean view vistas.' },
      { day: 5, title: 'Farewell & Departure', desc: 'Enjoy a leisurely gourmet morning buffet, wrap up checkout operations, and transfer back to the international airport.' }
    ],
    inclusions: ['4 Nights Premium Suites Resort accommodation', 'All daily gourmet breakfasts & beach dining setups', 'Private Catamaran sailing tour fee', 'Spa vouchers'],
    exclusions: ['International flight tickets', 'Personal shopping expenses', 'Optional scuba diving training upgrades']
  },
  {
    id: 2,
    title: 'Family Vacation',
    days: '6 Days Trip',
    price: 99517,
    image: '/images/family_beach.png',
    overview: 'Make memories that last a lifetime. This family-centered getaway features engaging children activities, guided snorkeling outings, interactive cultural crafts, and spacious family suites.',
    rating: '4.8',
    itinerary: [
      { day: 1, title: 'Arrival & Resort Scavenger Hunt', desc: 'Welcome check-in, orientation tour, and a fun kids scavenger hunt to explore the resort grounds.' },
      { day: 2, title: 'Guided Reef Snorkeling', desc: 'Snorkel in a protected coral lagoon with marine biology guides. Fun educational lectures for the children.' },
      { day: 3, title: 'Jungle Hike & Monkey Sanctuary', desc: 'Explore rainforest paths, view majestic waterfalls, and walk inside the local wildlife monkey reserve.' },
      { day: 4, title: 'Cultural Baking & Craft Making', desc: 'Participate in a traditional baking class and create custom shell necklaces with local artisans.' },
      { day: 5, title: 'Beach Bonfire & Storytelling', desc: 'Relax by a beach bonfire with toasted marshmallows, roasted local snacks, and native storytelling.' },
      { day: 6, title: 'Departure Operations', desc: 'Gather packing checklists, load airport shuttle transfers, and head back with wonderful memories.' }
    ],
    inclusions: ['5 Nights Family-Suite Resort lodgings', 'Full board kids meals and family dining menus', 'Expert nature guides and snorkeling kits', 'All activity entry fees'],
    exclusions: ['Grownup bar beverages', 'Hotel room service requests', 'Luggage insurance coverage']
  },
  {
    id: 3,
    title: 'Luxury Escape',
    days: '5 Days Trip',
    price: 124417,
    image: '/images/luxury_resort.png',
    overview: 'Experience the ultimate definition of lavish relaxation. This luxury vacation includes premium butler assistance, private infinity pool villas, helicopter airport transfers, and fine dining pairings.',
    rating: '4.9',
    itinerary: [
      { day: 1, title: 'Helicopter Transfer & VIP Check-In', desc: 'Fly from airport terminals direct to resort helipads. VIP fast-track check-in with your personal butler.' },
      { day: 2, title: 'Private Yacht Cruise', desc: 'Explore exclusive islands aboard a premium motor yacht with gourmet chef catering.' },
      { day: 3, title: 'Wine Pairing & Michelin Dinner', desc: 'Taste select vintage wines led by sommeliers, followed by a multi-course dinner at a Michelin restaurant.' },
      { day: 4, title: 'Custom Scenic Spa Retreat', desc: 'Personalized premium spa therapy in cliffside massage rooms overlooking the oceanic panorama.' },
      { day: 5, title: 'Leisure Checkout & Airport Flyback', desc: 'Late checkout service, helicopter transfers back to main terminals, and executive lounge access.' }
    ],
    inclusions: ['4 Nights Luxury Cliff Villa accommodation', 'Personal 24/7 Butler & Host concierge support', 'Scenic Helicopter airport transfers', 'All Michelin-starred dining & cruises'],
    exclusions: ['Optional resort boutique gallery purchases', 'Gratuities for local guides']
  }
];

export default function ToursPage({ selectedItem, setSelectedItem }) {
  const [bookingDate, setBookingDate] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Find active tour
  const activeTour = toursList.find(tour => tour.id === selectedItem);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingDate) {
      alert('Please select a date.');
      return;
    }
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      alert(`Booking Inquiry Submitted!\nTour: ${activeTour.title}\nDate: ${bookingDate}\nGuests: ${guestsCount}`);
    }, 2000);
  };

  // Render Details View
  if (activeTour) {
    return (
      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container">
          <button onClick={() => setSelectedItem(null)} className="article-back-btn">
            <ArrowLeft size={16} /> Back to Tours List
          </button>

          <h1 className="hero-title">{activeTour.title}</h1>
          <span className="package-days" style={{ fontSize: '16px', margin: '-16px 0 24px 0' }}>{activeTour.days}</span>

          <div className="tour-detail-wrapper">
            {/* Left Main Content */}
            <div>
              <div className="tour-gallery">
                <img src={activeTour.image} alt={activeTour.title} />
              </div>

              {/* Quick overview metrics */}
              <div className="tour-overview-meta">
                <div className="overview-meta-item">
                  <Clock size={18} />
                  <span>{activeTour.days}</span>
                </div>
                <div className="overview-meta-item">
                  <Star size={18} fill="#f59e0b" color="#f59e0b" />
                  <span>{activeTour.rating} Star Review</span>
                </div>
                <div className="overview-meta-item">
                  <Shield size={18} />
                  <span>Safe & Insured</span>
                </div>
              </div>

              {/* Overview Text */}
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.7', marginBottom: '32px' }}>
                {activeTour.overview}
              </p>

              {/* Timeline Itinerary */}
              <h2 className="tour-section-title">Tour Itinerary</h2>
              <div className="itinerary-timeline">
                {activeTour.itinerary.map((item) => (
                  <div key={item.day} className="timeline-item">
                    <div className="timeline-marker">{item.day}</div>
                    <div className="timeline-content">
                      <h3 className="timeline-title">Day {item.day}: {item.title}</h3>
                      <p className="timeline-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Inclusions & Exclusions */}
              <h2 className="tour-section-title" style={{ marginTop: '48px' }}>What's Included & Excluded</h2>
              <div className="inc-exc-grid">
                <div>
                  <h3 className="timeline-title" style={{ color: '#10b981', marginBottom: '16px' }}>Inclusions</h3>
                  <ul className="inc-list">
                    {activeTour.inclusions.map((inc, i) => (
                      <li key={i} className="inc-item">
                        <CheckCircle size={16} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="timeline-title" style={{ color: '#ef4444', marginBottom: '16px' }}>Exclusions</h3>
                  <ul className="exc-list">
                    {activeTour.exclusions.map((exc, i) => (
                      <li key={i} className="exc-item">
                        <XCircle size={16} />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Booking Sidebar */}
            <aside className="booking-card">
              <div className="booking-price-header">
                <div>
                  <span className="package-price-label">Price per person</span>
                  <div className="booking-price-amount">₹{activeTour.price.toLocaleString('en-IN')}</div>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-light)', fontWeight: 'bold' }}>All Taxes Included</div>
              </div>

              <form className="booking-form" onSubmit={handleBookingSubmit}>
                {bookingSubmitted && (
                  <div className="form-success-alert">
                    Processing Booking Inquiry...
                  </div>
                )}
                
                <div className="booking-field-group">
                  <label className="booking-field-label">Departure Date</label>
                  <input 
                    type="date" 
                    className="booking-form-input" 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    required
                  />
                </div>

                <div className="booking-field-group">
                  <label className="booking-field-label">Travelers Count</label>
                  <select 
                    className="booking-form-select"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5">5+ People</option>
                  </select>
                </div>

                {/* Live Price Calculator */}
                <div className="booking-price-calc">
                  <div className="calc-row">
                    <span>Base Fare (₹{activeTour.price.toLocaleString('en-IN')} × {guestsCount})</span>
                    <span>₹{(activeTour.price * guestsCount).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="calc-row">
                    <span>Booking Discount (5%)</span>
                    <span>-₹{Math.round(activeTour.price * guestsCount * 0.05).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="calc-row total">
                    <span>Estimated Total</span>
                    <span>₹{(activeTour.price * guestsCount - Math.round(activeTour.price * guestsCount * 0.05)).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                  Request Booking &rarr;
                </button>
              </form>
            </aside>
          </div>
        </div>
      </section>
    );
  }

  // Render List View
  return (
    <section id="tours" className="section" style={{ paddingTop: '160px' }}>
      <div className="container">
        <span className="section-subtitle">Holiday Packages</span>
        <h1 className="section-title" style={{ marginBottom: '40px' }}>Select Your Luxury Tour</h1>

        <div className="packages-grid">
          {toursList.map((pkg) => (
            <article key={pkg.id} className="package-card">
              <div className="package-img-container">
                <img src={pkg.image} alt={pkg.title} loading="lazy" />
              </div>
              
              <div className="package-content">
                <h3 className="package-title">{pkg.title}</h3>
                <span className="package-days">{pkg.days}</span>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {pkg.overview}
                </p>
                
                <div className="package-footer">
                  <div className="package-price-wrap">
                    <span className="package-price-label">From</span>
                    <span className="package-price-val">₹{pkg.price.toLocaleString('en-IN')}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedItem(pkg.id)} 
                    className="btn-primary" 
                    style={{ padding: '8px 16px', fontSize: '13px' }}
                  >
                    View Details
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
