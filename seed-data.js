const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB Atlas');

    // Clear existing data
    await Doctor.deleteMany({});

    // Sample doctors data
    const doctors = [
      {
        name: "Dr. John Smith",
        specialization: "Cardiology",
        experience: 15,
        email: "john.smith@hospital.com",
        phone: "+1234567890",
        availability: [
          { day: "Monday", startTime: "09:00", endTime: "17:00" },
          { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
          { day: "Friday", startTime: "09:00", endTime: "17:00" }
        ]
      },
      {
        name: "Dr. Sarah Johnson",
        specialization: "Pediatrics",
        experience: 12,
        email: "sarah.johnson@hospital.com",
        phone: "+1234567891",
        availability: [
          { day: "Tuesday", startTime: "08:00", endTime: "16:00" },
          { day: "Thursday", startTime: "08:00", endTime: "16:00" }
        ]
      },
      {
        name: "Dr. Michael Brown",
        specialization: "Orthopedics",
        experience: 20,
        email: "michael.brown@hospital.com",
        phone: "+1234567892",
        availability: [
          { day: "Monday", startTime: "10:00", endTime: "18:00" },
          { day: "Tuesday", startTime: "10:00", endTime: "18:00" },
          { day: "Thursday", startTime: "10:00", endTime: "18:00" }
        ]
      }
    ];

    await Doctor.insertMany(doctors);
    console.log('Sample doctors added to database');
    
    mongoose.connection.close();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

seedData();