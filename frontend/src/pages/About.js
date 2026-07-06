import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About MediCare Hospital</h1>
          <p>Committed to excellence in healthcare since 1999</p>
        </div>
      </div>

      <div className="container">
        <section className="about-content">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>To provide compassionate, accessible, high-quality healthcare services to our community while advancing medical knowledge through research and education.</p>
          </div>

          <div className="about-section">
            <h2>Our Vision</h2>
            <p>To be the leading healthcare provider recognized for clinical excellence, innovative treatments, and exceptional patient care.</p>
          </div>

          <div className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>🤝 Compassion</h3>
                <p>Treating every patient with empathy and respect</p>
              </div>
              <div className="value-item">
                <h3>⭐ Excellence</h3>
                <p>Maintaining highest standards in medical care</p>
              </div>
              <div className="value-item">
                <h3>🔬 Innovation</h3>
                <p>Embracing latest medical technologies</p>
              </div>
              <div className="value-item">
                <h3>🤲 Integrity</h3>
                <p>Upholding ethical practices always</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Why Choose Us</h2>
            <ul className="features-list">
              <li>✓ 500+ experienced doctors across specialties</li>
              <li>✓ State-of-the-art medical equipment</li>
              <li>✓ 24/7 emergency services</li>
              <li>✓ Comprehensive diagnostic facilities</li>
              <li>✓ Patient-centered care approach</li>
              <li>✓ Affordable healthcare packages</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
