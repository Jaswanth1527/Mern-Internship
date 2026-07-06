import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us for any inquiries or assistance</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <div className="info-item">
              <h3>📍 Address</h3>
              <p>123 Medical Street<br />Healthcare City, HC 12345</p>
            </div>
            <div className="info-item">
              <h3>📞 Phone</h3>
              <p>Emergency: +1 234 567 8900<br />Appointments: +1 234 567 8901</p>
            </div>
            <div className="info-item">
              <h3>📧 Email</h3>
              <p>info@medicare.com<br />support@medicare.com</p>
            </div>
            <div className="info-item">
              <h3>🕐 Working Hours</h3>
              <p>24/7 Emergency Services<br />OPD: Mon-Sat, 9:00 AM - 6:00 PM</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send Us a Message</h2>
            <div className="form-group">
              <label>Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Subject *</label>
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required></textarea>
            </div>
            <button type="submit" className="btn-submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
