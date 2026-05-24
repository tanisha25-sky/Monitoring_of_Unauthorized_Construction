const mongoose = require('mongoose');
const AlertSchema = new mongoose.Schema({
  title: String,
  message: String,
  severity: { type: String, enum: ['info', 'warning', 'critical'], default: 'warning' },
  report: { type: mongoose.Schema.Types.ObjectId, ref: 'DetectionReport' },
  read: { type: Boolean, default: false },
}, { timestamps: true });
module.exports = mongoose.model('Alert', AlertSchema);
