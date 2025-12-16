const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createTestUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const testUser = new User({
      name: 'Test User',
      email: 'test@hospital.com',
      password: '123456',
      phone: '1234567890',
      address: 'Test Address'
    });

    await testUser.save();
    console.log('Test user created successfully!');
    console.log('Email: test@hospital.com');
    console.log('Password: 123456');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error creating test user:', error);
  }
};

createTestUser();