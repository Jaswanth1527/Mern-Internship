import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './AdminSidebar.css';

function AdminSidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
      <div className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-icon">⚕️</span>
          <h2>Admin Panel</h2>
          <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
        </div>
        
        <nav className="sidebar-nav">
          <Link 
            to="/admin" 
            className={location.pathname === '/admin' ? 'active' : ''}
            onClick={() => setIsOpen(false)}
          >
            📊 Dashboard
          </Link>
          <Link 
            to="/admin/users" 
            className={location.pathname === '/admin/users' ? 'active' : ''}
            onClick={() => setIsOpen(false)}
          >
            👥 User Management
          </Link>
          <Link 
            to="/admin/facilities" 
            className={location.pathname === '/admin/facilities' ? 'active' : ''}
            onClick={() => setIsOpen(false)}
          >
            🏥 Facilities Management
          </Link>
          <Link to="/" className="back-link" onClick={() => setIsOpen(false)}>
            ← Back to Site
          </Link>
        </nav>
      </div>
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}
    </>
  );
}

export default AdminSidebar;