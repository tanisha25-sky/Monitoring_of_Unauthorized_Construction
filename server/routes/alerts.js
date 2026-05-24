const router = require('express').Router();
const Alert = require('../models/Alert');
const { protect } = require('../middleware/auth');

router.get('/', protect, async (_req, res) => {
  res.json(await Alert.find().populate('report').sort('-createdAt').limit(50));
});
router.patch('/:id/read', protect, async (req, res) => {
  res.json(await Alert.findByIdAndUpdate(req.params.id, { read: true }, { new: true }));
});
module.exports = router;
