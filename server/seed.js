require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Location = require('./models/Location');
const DroneSurvey = require('./models/DroneSurvey');
const DetectionReport = require('./models/DetectionReport');
const Alert = require('./models/Alert');

(async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany({}), Location.deleteMany({}),
    DroneSurvey.deleteMany({}), DetectionReport.deleteMany({}), Alert.deleteMany({}),
  ]);

  const [admin, officer, inspector] = await User.create([
    { name: 'Admin User',   email: 'admin@mcd.gov.in',     password: 'admin123',   role: 'admin' },
    { name: 'Survey Officer', email: 'officer@mcd.gov.in', password: 'officer123', role: 'officer', zone: 'North' },
    { name: 'Field Inspector', email: 'inspector@mcd.gov.in', password: 'inspect123', role: 'inspector', zone: 'South' },
  ]);

  const locs = await Location.insertMany([
    { name: 'Rohini Sector 7',  zone: 'North',   ward: 'W-12', lat: 28.7378, lng: 77.0697, riskLevel: 'high' },
    { name: 'Karol Bagh',       zone: 'Central', ward: 'W-08', lat: 28.6519, lng: 77.1909, riskLevel: 'medium' },
    { name: 'Saket',            zone: 'South',   ward: 'W-21', lat: 28.5245, lng: 77.2066, riskLevel: 'low' },
    { name: 'Dwarka Sector 12', zone: 'West',    ward: 'W-15', lat: 28.5921, lng: 77.0460, riskLevel: 'high' },
  ]);

  const surveys = await DroneSurvey.insertMany(locs.map((l, i) => ({
    title: `Survey ${i + 1} - ${l.name}`,
    zone: l.zone, ward: l.ward,
    coordinates: { lat: l.lat, lng: l.lng },
    aiScore: Math.random(),
    status: i % 2 ? 'flagged' : 'analyzed',
    surveyedBy: officer._id,
  })));

  const reports = await DetectionReport.insertMany(surveys.map((s, i) => ({
    survey: s._id, zone: s.zone, ward: s.ward,
    description: 'Suspicious rooftop extension detected by AI comparison.',
    risk: ['low', 'medium', 'high'][i % 3],
    status: ['open', 'investigating', 'resolved', 'rejected'][i % 4],
    coordinates: s.coordinates,
    createdBy: inspector._id,
  })));

  await Alert.insertMany(reports.map(r => ({
    title: `Alert in ${r.zone}`, message: r.description,
    severity: r.risk === 'high' ? 'critical' : 'warning', report: r._id,
  })));

  console.log('Seed complete ✓');
  await mongoose.disconnect();
})();
