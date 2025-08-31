const DetectionService = require('../services/detectionService');
const ResponseHelper = require('../utils/responseHelper');
const { INTERVIEW_QUESTIONS } = require('../config');

class DetectionController {
  /**
   * GET /results - Main endpoint for AI detection
   */
  static async getResults(req, res) {
    try {
      const { question } = req.query;
      
      if (question) {
        const result = await DetectionService.processSingleQuestion(question);
        return ResponseHelper.success(res, [result], 'Single question processed successfully');
      }
      
      const results = await DetectionService.processAllQuestions();
      return ResponseHelper.success(res, results, 'All questions processed successfully');
      
    } catch (error) {
      return ResponseHelper.error(res, 500, 'Failed to process detection request', error.message);
    }
  }

  /**
   * GET /health - Health check endpoint
   */
  static getHealth(req, res) {
    const healthData = {
      status: 'OK',
      service: 'AI Detection Results API',
      version: '1.0.0',
      uptime: Math.floor(process.uptime()),
      questionsAvailable: INTERVIEW_QUESTIONS.length,
      modelsConfigured: 3
    };
    
    return ResponseHelper.success(res, healthData, 'Service is healthy');
  }

  /**
   * GET /questions - List all available questions
   */
  static getQuestions(req, res) {
    return ResponseHelper.success(res, INTERVIEW_QUESTIONS, 'Available interview questions');
  }
}

module.exports = DetectionController;