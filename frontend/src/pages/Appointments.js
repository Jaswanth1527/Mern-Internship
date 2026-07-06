import React, { useState } from 'react';
import './Appointments.css';

function Appointments() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    department: '',
    doctor: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Appointment request submitted successfully!');
    setFormData({ name: '', email: '', phone: '', date: '', time: '', department: '', doctor: '', message: '' });
  };

  return (
    <div className="appointments-page">
      <div className="page-header">
        <div className="container">
          <h1>Book an Appointment</h1>
          <p>Schedule your visit with our healthcare professionals</p>
        </div>
      </div>

      <div className="container">
        <div className="appointment-form-wrapper">
          <form className="appointment-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Department *</label>
                <select name="department" value={formData.department} onChange={handleChange} required>
                  <option value="">Select Department</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="neurology">Neurology</option>
                  <option value="orthopedics">Orthopedics</option>
                  <option value="pediatrics">Pediatrics</option>
                  <option value="general">General Medicine</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Preferred Date *</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Preferred Time *</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Doctor Preference</label>
              <input type="text" name="doctor" value={formData.doctor} onChange={handleChange} placeholder="Optional" />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Any specific concerns or requirements..."></textarea>
            </div>

            <button type="submit" className="btn-submit">Book Appointment</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Appointments;
