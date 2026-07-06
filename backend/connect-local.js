const mongoose = require('mongoose');

// Use local MongoDB
const MONGODB_URI = 'mongodb://localhost:27017/hospital_management';

const connectLocal = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI);
    console.log('✅ Local MongoDB Connected:', conn.connection.host);
    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Local MongoDB failed:', error.message);
    console.log('📥 Install MongoDB: https://www.mongodb.com/try/download/community');
  }
};

connectLocal();