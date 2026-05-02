const express = require('express');
const { matchJob } = require('../controllers/job.controller');

const router = express.Router();

router.post('/match', matchJob);

module.exports = router;
