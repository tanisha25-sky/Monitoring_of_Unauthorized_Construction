const router = require('express').Router();
const Location = require('../models/Location');
const { protect } = require('../middleware/auth');
const allow = require('../middleware/roles');

router.get('/', protect, async (_req, res) => res.json(await Location.find()));
router.post('/', protect, allow('admin', 'officer'), async (req, res) =>
  res.status(201).json(await Location.create(req.body))
);
module.exports = router;
