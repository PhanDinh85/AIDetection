const AIModelService = require('./aiModelService');
const logger = require('../utils/logger');
const { INTERVIEW_QUESTIONS } = require('../config');

class DetectionService {
  /**
   * Thực hiện fallback logic: ModelA → ModelB → ModelC
   */
  static async detectWithFallback(question) {
    const startTime = Date.now();
    const models = [
      { fn: AIModelService.callModelA, name: 'ModelA' },
      { fn: AIModelService.callModelB, name: 'ModelB' },
      { fn: AIModelService.callModelC, name: 'ModelC' }
    ];

    for (let i = 0; i < models.length; i++) {
      const { fn, name } = models[i];
      
      try {
        logger.info(`Attempting ${name} for question: "${question}"`);
        
        const result = await fn();
        const timeTaken = Date.now() - startTime;
        
        logger.success(`${name} succeeded in ${timeTaken}ms`);
        
        return {
          question,
          model: result.model,
          confidence: Number(result.confidence.toFixed(2)),
          result: result.result,
          timeTaken
        };
        
      } catch (error) {
        logger.warn(`${name} failed: ${error.message}`);
        
        if (i === models.length - 1) {
          throw new Error('All models failed to process the request');
        }
      }
    }
  }

  /**
   * Xử lý tất cả câu hỏi interview song song
   */
  static async processAllQuestions() {
    logger.info('Processing all interview questions in parallel');
    
    const promises = INTERVIEW_QUESTIONS.map(question => 
      this.detectWithFallback(question)
    );
    
    return await Promise.all(promises);
  }

  /**
   * Xử lý một câu hỏi cụ thể
   */
  static async processSingleQuestion(question) {
    if (!question || typeof question !== 'string') {
      throw new Error('Question must be a non-empty string');
    }
    
    logger.info(`Processing single question: "${question}"`);
    return await this.detectWithFallback(question.trim());
  }
}

module.exports = DetectionService;