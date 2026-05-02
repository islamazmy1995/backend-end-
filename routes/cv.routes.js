const express = require('express');
const { uploadCV, analyzeCV } = require('../controllers/cv.controller');
const { protect } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

const router = express.Router();

router.post('/upload', protect, upload.single('cv'), uploadCV);
router.post('/analyze', analyzeCV);

module.exports = router;
