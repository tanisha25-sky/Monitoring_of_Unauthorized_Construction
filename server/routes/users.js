const router = require('express').Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const allow = require('../middleware/roles');

router.get('/', protect, allow('admin'), async (_req, res) => {
  res.json(await User.find().select('-password').sort('-createdAt'));
});
router.delete('/:id', protect, allow('admin'), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});
router.patch('/:id', protect, allow('admin'), async (req, res) => {
  const u = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
  res.json(u);
});

module.exports = router;
