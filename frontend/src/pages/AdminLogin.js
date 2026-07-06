import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function AdminLogin() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Admin credentials
    if (formData.username === 'admin' && formData.password === 'admin123') {
      localStorage.setItem('adminAuth', 'true');
      alert('Admin login successful!');
      navigate('/admin');
    } else {
      alert('Invalid admin credentials!');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <span className="login-icon">🔐</span>
            <h1>Admin Access</h1>
            <p>Hospital Management System</p>
          </div>
          
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Admin Login</h2>
            
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text" 
                name="username" 
                value={formData.username} 
                onChange={handleChange} 
                placeholder="Enter admin username"
                required 
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleChange} 
                placeholder="Enter admin password"
                required 
              />
            </div>

            <button type="submit" className="btn-login">Admin Login</button>
            
            <div className="login-footer">
              <span>Default: admin / admin123</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;