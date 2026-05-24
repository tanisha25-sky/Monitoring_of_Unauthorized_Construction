const router = require('express').Router();
const DetectionReport = require('../models/DetectionReport');
const { protect } = require('../middleware/auth');
const allow = require('../middleware/roles');

router.get('/', protect, async (req, res) => {
  const { zone, status, risk, from, to } = req.query;
  const q = {};
  if (zone) q.zone = zone;
  if (status) q.status = status;
  if (risk) q.risk = risk;
  if (from || to) q.createdAt = { ...(from && { $gte: new Date(from) }), ...(to && { $lte: new Date(to) }) };
  res.json(await DetectionReport.find(q).populate('createdBy', 'name role').sort('-createdAt'));
});

router.post('/', protect, allow('inspector', 'admin'), async (req, res) => {
  const r = await DetectionReport.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(r);
});

router.patch('/:id', protect, allow('inspector', 'admin'), async (req, res) => {
  const r = await DetectionReport.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(r);
});

router.get('/stats/summary', protect, async (_req, res) => {
  const [total, open, high] = await Promise.all([
    DetectionReport.countDocuments(),
    DetectionReport.countDocuments({ status: 'open' }),
    DetectionReport.countDocuments({ risk: 'high' }),
  ]);
  const byZone = await DetectionReport.aggregate([{ $group: { _id: '$zone', count: { $sum: 1 } } }]);
  res.json({ total, open, high, byZone });
});

module.exports = router;
