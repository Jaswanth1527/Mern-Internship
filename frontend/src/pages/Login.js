import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import './Login.css';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await authAPI.login(formData);
      const { token, user } = response.data;
      
      // Store token in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      alert(`Welcome back, ${user.name}! Logged in successfully.`);
      navigate('/');
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please check your credentials.';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <span className="login-icon">⚕️</span>
            <h1>MediCare</h1>
            <p>Hospital Management System</p>
          </div>
          
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Login</h2>
            
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="Enter your email"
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
                placeholder="Enter your password"
                required 
              />
            </div>

            <button type="submit" className="btn-login" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
            
            <div className="login-footer">
              <Link to="/forgot-password">Forgot Password?</Link>
              <span>Don't have an account? <Link to="/signup">Sign Up</Link></span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
