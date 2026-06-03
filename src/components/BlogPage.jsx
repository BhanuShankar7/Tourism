import React from 'react';
import { ArrowLeft, Clock, User, Bookmark } from 'lucide-react';

const articlesList = [
  {
    id: 1,
    title: '10 Most Beautiful Coastal Towns to Visit in 2024',
    category: 'Travel',
    date: 'May 12, 2024',
    image: '/images/coastal_town.png',
    author: 'Elena Rostova',
    readTime: '6 mins read',
    content: (
      <>
        <p>There is something inherently therapeutic about the intersection of land and sea. In 2024, travelers are seeking out destinations that offer not just visual grandeur, but a slower, more authentic pace of coastal life. From the steep colorful cliffs of Amalfi to hidden gems along the Mediterranean, coastal towns remain the ultimate sanctuary for weary souls.</p>
        <div className="article-pullquote">
          "To live by the sea is to understand the rhythm of life—each wave bringing new horizons, each sunset leaving quiet memories."
        </div>
        <p>The Amalfi Coast of Italy, particularly Positano, cascades down to the sparkling blue Tyrrhenian Sea with pastel houses perched precariously on vertical slopes. Wandering through its narrow, winding alleys draped in pink bougainvillea is like stepping inside a postcard. Early morning walks before the crowds arrive offer a rare chance to connect with local fishermen and taste freshly baked lemon pastries straight from wood-fired ovens.</p>
        <h3 className="article-subheading">Hidden Gems of the Greek Cyclades</h3>
        <p>While Oia in Santorini remains globally famous, smaller fishing ports like Naoussa in Paros or Klima in Milos offer a quieter glimpse of traditional Cycladic life. Milos, in particular, features colorful boathouses carved directly into volcanic rock cliffs, where doors are painted in vibrant shades of blue, red, and yellow. Watching local children dive into crystal-clear waters from whitewashed jetties reminds us that travel is best enjoyed through local eyes.</p>
      </>
    )
  },
  {
    id: 2,
    title: 'Packing Checklist for a Perfect Vacation',
    category: 'Travel Tips',
    date: 'May 8, 2024',
    image: '/images/misty_mountains.png',
    author: 'David Vance',
    readTime: '4 mins read',
    content: (
      <>
        <p>Packing is an art form. Over-packing creates physical strain and unnecessary luggage fees, while under-packing leads to high-stress emergency runs to local convenience stores. The secret lies in creating a smart capsule wardrobe and embracing modern packing utilities like packing cubes.</p>
        <h3 className="article-subheading">The Rule of Three</h3>
        <p>When organizing clothing parameters, always remember the rule of three: pack three tops for every one bottom. Opt for breathable, moisture-wicking fabrics that roll tightly to occupy minimal drawer space. Laying out all items on your bed before placing them inside luggage is an excellent visual filter to eliminate excess weight.</p>
        <div className="article-pullquote">
          "Pack light, live deep. The lighter your luggage, the more room you have for experiences."
        </div>
        <p>Never forget to organize your documents bag. Keep physical copies of passports, travel insurance credentials, and medical history summaries in a sealed waterproof container. Storing digital offline backups on Google Drive or Apple iCloud ensures you are never stranded in regions without cellular reception.</p>
      </>
    )
  },
  {
    id: 3,
    title: 'How to Travel More and Stress Less',
    category: 'Travel Guide',
    date: 'May 4, 2024',
    image: '/images/beach_sunset.png',
    author: 'Sarah Jenkins',
    readTime: '5 mins read',
    content: (
      <>
        <p>Many of us embark on journeys to escape daily stress, only to find ourselves overwhelmed by flight delays, missed bookings, and language barriers. Travel anxiety is real, but with the right mindset and strategic planning, it can be easily managed.</p>
        <h3 className="article-subheading">Embracing the Unplanned</h3>
        <p>The most memorable travel stories almost always emerge from unexpected moments. If a flight is delayed or an excursion is rained out, take it as an invitation to slow down. Visit a neighborhood coffee shop, write in your travel journal, or strike up a conversation with local residents. Relinquishing rigid itineraries is the first step toward genuine travel relaxation.</p>
        <div className="article-pullquote">
          "Travel is not about ticking off boxes. It is about discovering parts of yourself that only unfamiliar streets can reveal."
        </div>
        <p>Make wellness a travel priority. Stay hydrated, schedule mid-afternoon recharge breaks, and don't push yourself to see every tourist museum in a single afternoon. Remember, the goal of a vacation is to return refreshed and inspired.</p>
      </>
    )
  }
];

export default function BlogPage({ selectedItem, setSelectedItem }) {
  // Find active article
  const activeArticle = articlesList.find(art => art.id === selectedItem);

  // Render Article Reader View
  if (activeArticle) {
    return (
      <section className="section" style={{ paddingTop: '160px' }}>
        <div className="container article-reader-container">
          <button onClick={() => setSelectedItem(null)} className="article-back-btn">
            <ArrowLeft size={16} /> Back to Travel Guide
          </button>

          <header className="article-header">
            <div className="article-reader-meta">
              <span>{activeArticle.category}</span>
              <span className="date">{activeArticle.date}</span>
            </div>
            <h1 className="article-reader-title">{activeArticle.title}</h1>
            
            {/* Author and read time */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '500' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={16} />
                <span>By {activeArticle.author}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={16} />
                <span>{activeArticle.readTime}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Bookmark size={16} />
                <span>Wanderly Travel Logs</span>
              </div>
            </div>
          </header>

          <div className="article-banner-img">
            <img src={activeArticle.image} alt={activeArticle.title} />
          </div>

          <article className="article-body-content">
            {activeArticle.content}
          </article>
        </div>
      </section>
    );
  }

  // Render List View
  return (
    <section id="stories" className="section" style={{ paddingTop: '160px' }}>
      <div className="container">
        <span className="section-subtitle">Travel Stories & Tips</span>
        <h1 className="section-title" style={{ marginBottom: '40px' }}>For Your Next Trip</h1>

        <div className="stories-grid">
          {articlesList.map((story) => (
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
                
                <button 
                  onClick={() => setSelectedItem(story.id)} 
                  className="btn-primary" 
                  style={{ padding: '8px 16px', fontSize: '13px' }}
                >
                  Read Article &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
