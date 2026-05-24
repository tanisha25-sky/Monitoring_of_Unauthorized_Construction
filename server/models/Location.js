const mongoose = require('mongoose');
const LocationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  zone: String,
  ward: String,
  lat: Number,
  lng: Number,
  riskLevel: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
}, { timestamps: true });
module.exports = mongoose.model('Location', LocationSchema);
