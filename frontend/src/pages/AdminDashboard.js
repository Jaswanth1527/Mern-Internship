import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();





  const handleAddDoctor = () => {
    const doctorName = prompt('Enter doctor name:');
    const specialty = prompt('Enter specialty:');
    const experience = prompt('Enter years of experience:');
    if (doctorName && specialty && experience) {
      const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
      const newDoctor = {
        id: Date.now(),
        name: doctorName,
        specialty: specialty,
        experience: experience,
        createdAt: new Date().toISOString()
      };
      doctors.push(newDoctor);
      localStorage.setItem('doctors', JSON.stringify(doctors));
      alert(`Dr. ${doctorName} (${specialty}) added successfully!`);
    }
  };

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
          <Link to="/admin" className="nav-item active">📊 Dashboard</Link>
          <Link to="/admin/users" className="nav-item">👥 Users</Link>
          <Link to="/admin/facilities" className="nav-item">🏢 Facilities</Link>
        </nav>
      </div>
      <div className="admin-workspace">
        <header className="workspace-header">
          <h1>Dashboard Overview</h1>
          <div className="notification-panel">
            <span className="notification-badge">🔔 3</span>
          </div>
        </header>
        
        <div className="stats-section">
          <div className="stat-card blue">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>Total Patients</h3>
              <p>1,234</p>
            </div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <h3>Appointments</h3>
              <p>56</p>
            </div>
          </div>
          <div className="stat-card purple">
            <div className="stat-icon">👨⚕️</div>
            <div className="stat-info">
              <h3>Doctors</h3>
              <p>24</p>
            </div>
          </div>
          <div className="stat-card orange">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Revenue</h3>
              <p>$45,678</p>
            </div>
          </div>
        </div>

        <div className="action-tiles">
          <div className="action-tile create-doctor" onClick={handleAddDoctor}>
            <div className="tile-icon">👨⚕️</div>
            <h3>Add Doctor</h3>
            <p>Register new medical staff</p>
          </div>
          <Link to="/admin/facilities" className="action-tile create-service">
            <div className="tile-icon">🩺</div>
            <h3>Manage Facilities</h3>
            <p>Access facilities management</p>
          </Link>
          <Link to="/admin/users" className="action-tile create-user">
            <div className="tile-icon">👤</div>
            <h3>Manage Users</h3>
            <p>Access user management</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;