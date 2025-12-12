// backend/config/db.js
// Database connection helper using Mongoose.

const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGO_URI is not defined. Please set it in .env');
  }
  try {
    await mongoose.connect(uri, {
      // useNewUrlParser and useUnifiedTopology options are default in Mongoose 6+
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    throw err;
  }
}

module.exports = connectDB;
