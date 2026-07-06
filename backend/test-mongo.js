const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
  try {
    console.log('🔄 Testing MongoDB connection...');
    console.log('📍 URI:', process.env.MONGODB_URI.replace(/\/\/.*:.*@/, '//***:***@'));
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log('🏠 Host:', conn.connection.host);
    console.log('📊 Database:', conn.connection.name);
    console.log('🔌 Ready State:', conn.connection.readyState);
    
    await mongoose.disconnect();
    console.log('🔚 Connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB connection failed:');
    console.error('📝 Error:', error.message);
    console.error('🔍 Check:');
    console.error('   - Network connection');
    console.error('   - MongoDB Atlas cluster status');
    console.error('   - Username and password');
    console.error('   - IP whitelist settings');
    process.exit(1);
  }
};

testConnection();