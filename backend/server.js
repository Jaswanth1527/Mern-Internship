const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// MongoDB Atlas Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    if (error.message.includes('IP')) {
      console.error('🚫 IP Address not whitelisted!');
      console.error('🔧 Fix: Add your IP to MongoDB Atlas Network Access');
      console.error('🌐 Or use 0.0.0.0/0 to allow all IPs (for development only)');
    }
    console.error('🔍 Check: Network connection, credentials, and IP whitelist');
    console.log('⚠️ Server running without database connection');
  }
};

// Routes
app.use('/api/auth', require('./routers/auth'));
app.use('/api/users', require('./routers/users'));
app.use('/api/doctors', require('./routers/doctors'));
app.use('/api/appointments', require('./routers/appointments'));

app.get('/', (req, res) => {
  res.json({ message: 'Hospital Management System API Running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Connect to MongoDB
connectDB();