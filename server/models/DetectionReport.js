const mongoose = require('mongoose');
const DetectionReportSchema = new mongoose.Schema({
  survey: { type: mongoose.Schema.Types.ObjectId, ref: 'DroneSurvey' },
  zone: String,
  ward: String,
  description: String,
  risk: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['open', 'investigating', 'resolved', 'rejected'], default: 'open' },
  coordinates: { lat: Number, lng: Number },
  evidenceImage: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: String,
}, { timestamps: true });
module.exports = mongoose.model('DetectionReport', DetectionReportSchema);
