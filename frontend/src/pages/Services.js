import React from 'react';
import './Services.css';

function Services() {
  const services = [
    { icon: '🏥', title: 'Emergency Care', desc: '24/7 emergency services with state-of-the-art facilities and expert medical staff ready to handle any critical situation.' },
    { icon: '❤️', title: 'Cardiology', desc: 'Comprehensive heart care including diagnostics, treatment, and preventive cardiology services.' },
    { icon: '🧠', title: 'Neurology', desc: 'Advanced neurological care for brain and nervous system disorders with cutting-edge technology.' },
    { icon: '🦴', title: 'Orthopedics', desc: 'Expert treatment for bone, joint, and muscle conditions with modern surgical techniques.' },
    { icon: '👶', title: 'Pediatrics', desc: 'Specialized healthcare for infants, children, and adolescents with compassionate care.' },
    { icon: '🔬', title: 'Laboratory', desc: 'Advanced diagnostic services with accurate and timely test results.' },
    { icon: '💊', title: 'Pharmacy', desc: 'Full-service pharmacy with a wide range of medications and healthcare products.' },
    { icon: '🩺', title: 'General Medicine', desc: 'Comprehensive primary care services for all age groups and common health conditions.' },
    { icon: '👁️', title: 'Ophthalmology', desc: 'Complete eye care services including vision testing, treatment, and surgery.' }
  ];

  return (
    <div className="services-page">
      <div className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive healthcare services for all your medical needs</p>
        </div>
      </div>

      <div className="container">
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
