const router = require('express').Router();
const DroneSurvey = require('../models/DroneSurvey');
const DetectionReport = require('../models/DetectionReport');
const Alert = require('../models/Alert');
const { protect } = require('../middleware/auth');
const allow = require('../middleware/roles');
const upload = require('../middleware/upload');
const { compareImages } = require('../controllers/aiDetect');

router.get('/', protect, async (req, res) => {
  const { zone, status } = req.query;
  const q = {};
  if (zone) q.zone = zone;
  if (status) q.status = status;
  res.json(await DroneSurvey.find(q).populate('surveyedBy', 'name role').sort('-createdAt'));
});

router.post(
  '/',
  protect,
  allow('officer', 'admin'),
  upload.fields([{ name: 'previousImage' }, { name: 'currentImage' }, { name: 'video' }]),
  async (req, res) => {
    try {
      const { title, zone, ward, lat, lng } = req.body;
      const previousImage = req.files?.previousImage?.[0]?.filename;
      const currentImage = req.files?.currentImage?.[0]?.filename;
      const videoUrl = req.files?.video?.[0]?.filename;

      const survey = await DroneSurvey.create({
        title, zone, ward,
        coordinates: { lat: Number(lat) || 0, lng: Number(lng) || 0 },
        previousImage, currentImage, videoUrl,
        surveyedBy: req.user._id,
      });

      if (previousImage && currentImage) {
        const ai = compareImages(previousImage, currentImage);
        survey.aiScore = ai.score;
        survey.status = ai.suspicious ? 'flagged' : 'analyzed';
        await survey.save();

        if (ai.suspicious) {
          const report = await DetectionReport.create({
            survey: survey._id, zone, ward,
            description: `AI flagged suspicious change (score ${ai.score})`,
            risk: ai.risk,
            coordinates: survey.coordinates,
            evidenceImage: currentImage,
            createdBy: req.user._id,
          });
          await Alert.create({
            title: `Unauthorized construction suspected (${zone || 'unknown'})`,
            message: report.description,
            severity: ai.risk === 'high' ? 'critical' : 'warning',
            report: report._id,
          });
        }
      }

      res.status(201).json(survey);
    } catch (e) { res.status(500).json({ message: e.message }); }
  }
);

router.get('/:id', protect, async (req, res) => {
  res.json(await DroneSurvey.findById(req.params.id).populate('surveyedBy', 'name'));
});

module.exports = router;
