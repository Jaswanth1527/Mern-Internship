import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Session-based auth - fetch user from API instead
    const fetchUser = async () => {
      try {
        // This would need to be implemented in your API
        // const response = await api.get('/auth/me');
        // setUser(response.data);
        
        // For now, redirect to login
        navigate('/login');
      } catch (error) {
        navigate('/login');
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    // Session-based logout - call API logout endpoint
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">
            <span className="avatar-icon">👤</span>
          </div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
          </div>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>

        <div className="profile-content">
          <div className="profile-card">
            <h2>Personal Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Full Name</label>
                <p>{user.name}</p>
              </div>
              <div className="info-item">
                <label>Email</label>
                <p>{user.email}</p>
              </div>
              <div className="info-item">
                <label>Phone</label>
                <p>{user.phone}</p>
              </div>
              <div className="info-item">
                <label>Date of Birth</label>
                <p>{user.dateOfBirth}</p>
              </div>
              <div className="info-item">
                <label>Gender</label>
                <p>{user.gender}</p>
              </div>
              <div className="info-item">
                <label>Emergency Contact</label>
                <p>{user.emergencyContact}</p>
              </div>
              <div className="info-item full-width">
                <label>Address</label>
                <p>{user.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;