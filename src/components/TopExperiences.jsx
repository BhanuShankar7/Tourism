import React from 'react';
import { Anchor, Wind, Trees, BookOpen, ArrowRight } from 'lucide-react';

const experiencesData = [
  {
    id: 1,
    icon: <Anchor size={22} />,
    title: 'Island Hopping',
    desc: 'Explore stunning islands, sandy beaches, and crystal-clear tropical waters.'
  },
  {
    id: 2,
    icon: <Wind size={22} />,
    title: 'Hot Air Balloon',
    desc: 'Soar above the world at sunrise and enjoy breathtaking panoramic views.'
  },
  {
    id: 3,
    icon: <Trees size={22} />,
    title: 'Jungle Adventure',
    desc: 'Discover wild nature, exotic wildlife, and lush forest pathways.'
  },
  {
    id: 4,
    icon: <BookOpen size={22} />,
    title: 'Cultural Tour',
    desc: 'Immerse yourself in rich local culture, historical heritage, and traditions.'
  }
];

export default function TopExperiences() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-subtitle">Top Experiences</span>
            <h2 className="section-title">Unforgettable Experiences Just For You</h2>
          </div>
          <a href="#experiences" className="view-all-link">
            View All Experiences <ArrowRight size={16} />
          </a>
        </div>

        <div className="experiences-grid">
          {experiencesData.map((exp) => (
            <div key={exp.id} className="experience-card">
              <div className="exp-top-part">
                <div className="exp-icon-box">
                  {exp.icon}
                </div>
                <h3 className="exp-title">{exp.title}</h3>
                <p className="exp-desc">{exp.desc}</p>
              </div>
              
              <button className="exp-arrow-btn" aria-label={`Learn more about ${exp.title}`}>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
