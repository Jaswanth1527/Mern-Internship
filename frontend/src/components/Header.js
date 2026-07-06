import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="nav">
          <Link to="/" className="logo">
            <span className="logo-icon">⚕️</span>
            <span className="logo-text">MediCare</span>
          </Link>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
          <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link to="/doctors" onClick={() => setMenuOpen(false)}>Doctors</Link>
            <Link to="/appointments" onClick={() => setMenuOpen(false)}>Appointments</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link to="/admin" className="admin-link" onClick={() => setMenuOpen(false)}>Admin</Link>
            <Link to="/profile" className="profile-link" onClick={() => setMenuOpen(false)}>Profile</Link>
            <Link to="/login" className="login-link" onClick={() => setMenuOpen(false)}>Login</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
