const mongoose = require('mongoose');
const DroneSurveySchema = new mongoose.Schema({
  title: { type: String, required: true },
  zone: String,
  ward: String,
  coordinates: { lat: Number, lng: Number },
  previousImage: String,
  currentImage: String,
  videoUrl: String,
  surveyDate: { type: Date, default: Date.now },
  surveyedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  aiScore: Number,
  status: { type: String, enum: ['pending', 'analyzed', 'flagged'], default: 'pending' },
}, { timestamps: true });
module.exports = mongoose.model('DroneSurvey', DroneSurveySchema);
