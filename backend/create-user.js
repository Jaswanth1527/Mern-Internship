const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createTestUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB Atlas');

    // Create test user
    const testUser = new User({
      name: 'Test User',
      email: 'test@hospital.com',
      password: '123456',
      phone: '1234567890',
      gender: 'male',
      address: 'Test Address'
    });

    await testUser.save();
    console.log('Test user created successfully');
    
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error.message);
  }
};

createTestUser();