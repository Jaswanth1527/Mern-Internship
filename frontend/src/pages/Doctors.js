import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Doctors.css';

function Doctors() {
  const [allDoctors, setAllDoctors] = useState([]);

  useEffect(() => {
    const defaultDoctors = [
      { name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', experience: '15 years', image: '👩⚕️' },
      { name: 'Dr. Michael Chen', specialty: 'Neurologist', experience: '12 years', image: '👨⚕️' },
      { name: 'Dr. Emily Davis', specialty: 'Pediatrician', experience: '10 years', image: '👩⚕️' },
      { name: 'Dr. James Wilson', specialty: 'Orthopedic Surgeon', experience: '18 years', image: '👨⚕️' },
      { name: 'Dr. Lisa Anderson', specialty: 'Dermatologist', experience: '8 years', image: '👩⚕️' },
      { name: 'Dr. Robert Taylor', specialty: 'General Physician', experience: '20 years', image: '👨⚕️' }
    ];
    const adminDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    const formattedAdminDoctors = adminDoctors.map(doctor => ({
      name: `Dr. ${doctor.name}`,
      specialty: doctor.specialty,
      experience: `${doctor.experience} years`,
      image: '👨⚕️'
    }));
    setAllDoctors([...defaultDoctors, ...formattedAdminDoctors]);
  }, []);

  return (
    <div className="doctors-page">
      <div className="page-header">
        <div className="container">
          <h1>Our Expert Doctors</h1>
          <p>Meet our team of experienced healthcare professionals</p>
        </div>
      </div>

      <div className="container">
        <div className="doctors-grid">
          {allDoctors.map((doctor, index) => (
            <div key={index} className="doctor-card">
              <div className="doctor-image">{doctor.image}</div>
              <h3>{doctor.name}</h3>
              <p className="specialty">{doctor.specialty}</p>
              <p className="experience">Experience: {doctor.experience}</p>
              <Link to="/appointments" className="btn-book">Book Appointment</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Doctors;
