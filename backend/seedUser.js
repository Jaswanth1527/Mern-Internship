const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create test user
    const testUser = new User({
      name: 'Test User',
      email: 'test@hospital.com',
      password: '123456',
      role: 'patient'
    });

    await testUser.save();
    console.log('Test user created successfully');
    console.log('Login credentials:');
    console.log('Email: test@hospital.com');
    console.log('Password: 123456');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

seedUser();