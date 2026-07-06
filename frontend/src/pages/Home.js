import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Your Health, Our Priority</h1>
            <p>Comprehensive healthcare management system providing quality medical services 24/7</p>
            <div className="hero-buttons">
              <Link to="/appointments" className="btn btn-primary">Book Appointment</Link>
              <Link to="/contact" className="btn btn-secondary">Emergency</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>Emergency Care</h3>
              <p>24/7 emergency medical services with expert care</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Expert Doctors</h3>
              <p>Experienced specialists across all medical fields</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔬</div>
              <h3>Lab Services</h3>
              <p>Advanced diagnostic and laboratory facilities</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💊</div>
              <h3>Pharmacy</h3>
              <p>In-house pharmacy with all essential medicines</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛏️</div>
              <h3>Patient Care</h3>
              <p>Comfortable rooms with modern amenities</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Online Booking</h3>
              <p>Easy appointment scheduling through our portal</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Expert Doctors</p>
            </div>
            <div className="stat-item">
              <h3>50K+</h3>
              <p>Happy Patients</p>
            </div>
            <div className="stat-item">
              <h3>25+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>100+</h3>
              <p>Medical Beds</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
