import React, { useState } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with: ${email}!`);
      setEmail('');
    } else {
      alert('Please enter a valid email address.');
    }
  };

  return (
    <section className="section">
      <div className="container">
        <div className="cta-wrapper">
          <img 
            className="cta-bg" 
            src="/images/mountain_hiker.png" 
            alt="Scenic mountain valley background" 
            loading="lazy"
          />
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Next Adventure?</h2>
            <p className="cta-subtitle">
              Subscribe to get the best travel deals, inspiration, and guides sent straight to your inbox.
            </p>
            <form className="cta-form" onSubmit={handleSubscribe}>
              <input 
                type="email" 
                className="cta-input" 
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="cta-submit-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
