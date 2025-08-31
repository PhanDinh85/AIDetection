const express = require('express');
const DetectionController = require('../controllers/detectionController');
const ResponseHelper = require('../utils/responseHelper');

const router = express.Router();

// API routes
router.get('/results', DetectionController.getResults);
router.get('/health', DetectionController.getHealth);
router.get('/questions', DetectionController.getQuestions);

// Catch-all route for undefined endpoints
router.use((req, res) => {
  ResponseHelper.error(res, 404, `Endpoint ${req.originalUrl} not found`);
});

module.exports = router;