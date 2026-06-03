import React from 'react';
import { ArrowRight } from 'lucide-react';

const storiesData = [
  {
    id: 1,
    title: '10 Most Beautiful Coastal Towns to Visit in 2024',
    category: 'Travel',
    date: 'May 12, 2024',
    image: '/images/coastal_town.png'
  },
  {
    id: 2,
    title: 'Packing Checklist for a Perfect Vacation',
    category: 'Travel Tips',
    date: 'May 8, 2024',
    image: '/images/misty_mountains.png'
  },
  {
    id: 3,
    title: 'How to Travel More and Stress Less',
    category: 'Travel Guide',
    date: 'May 4, 2024',
    image: '/images/beach_sunset.png'
  }
];

export default function TravelStories() {
  return (
    <section id="stories" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-subtitle">Travel Stories & Tips</span>
            <h2 className="section-title">For Your Next Trip</h2>
          </div>
          <a href="#stories" className="view-all-link">
            View All Articles <ArrowRight size={16} />
          </a>
        </div>

        <div className="stories-grid">
          {storiesData.map((story) => (
            <article key={story.id} className="story-card">
              <div className="story-img-container">
                <img src={story.image} alt={story.title} loading="lazy" />
              </div>
              
              <div className="story-content">
                <div className="story-meta">
                  <span>{story.category}</span>
                  <span className="story-date">{story.date}</span>
                </div>
                
                <h3 className="story-title">{story.title}</h3>
                
                <a href="#stories" className="story-readmore-link">
                  Read Article <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
