// backend/models/Device.js
// Mongoose schema and model for a network device.

const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  ip: { type: String, required: true, trim: true },
  status: { type: String, enum: ['online', 'offline'], default: 'offline' },
  lastUpdated: { type: Date, default: Date.now }
});

// Optional index on IP for faster lookups
deviceSchema.index({ ip: 1 });

module.exports = mongoose.model('Device', deviceSchema);
