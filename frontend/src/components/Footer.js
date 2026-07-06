import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>MediCare Hospital</h4>
            <p>Providing quality healthcare services with compassion and excellence.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/services">Services</Link>
            <Link to="/doctors">Doctors</Link>
            <Link to="/appointments">Appointments</Link>
            <Link to="/about">About Us</Link>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📞 +1 234 567 8900</p>
            <p>📧 info@medicare.com</p>
            <p>📍 123 Medical St, City</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 MediCare Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
