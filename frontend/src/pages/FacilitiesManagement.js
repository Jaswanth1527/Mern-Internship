import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function FacilitiesManagement() {
  const navigate = useNavigate();


  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>🏥 MediCare Admin</h2>
        </div>
        <nav className="sidebar-nav">
          <Link to="/" className="nav-item">🏠 Home</Link>
          <button onClick={() => {
            localStorage.removeItem('adminAuth');
            navigate('/admin-login');
          }} className="nav-item logout-btn">🚪 Logout</button>
          <Link to="/admin" className="nav-item">📊 Dashboard</Link>
          <Link to="/admin/users" className="nav-item">👥 Users</Link>
          <Link to="/admin/facilities" className="nav-item active">🏢 Facilities</Link>
        </nav>
      </div>
      <div className="admin-workspace">
        <header className="workspace-header">
          <h1>Facilities Management</h1>
          <div className="notification-panel">
            <span className="notification-badge">🔔 2</span>
          </div>
        </header>
        
        <div className="stats-section">
          <div className="stat-card blue">
            <div className="stat-icon">🏠</div>
            <div className="stat-info">
              <h3>Total Rooms</h3>
              <p>150</p>
            </div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Available Rooms</h3>
              <p>45</p>
            </div>
          </div>
          <div className="stat-card purple">
            <div className="stat-icon">🩺</div>
            <div className="stat-info">
              <h3>Equipment</h3>
              <p>320</p>
            </div>
          </div>
          <div className="stat-card orange">
            <div className="stat-icon">🔧</div>
            <div className="stat-info">
              <h3>Maintenance</h3>
              <p>12</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FacilitiesManagement;