const { MODELS } = require('../config');

const callModel = async (modelName, delay, successRate) => {
  await new Promise(r => setTimeout(r, delay));
  if (Math.random() > successRate) throw new Error(`${modelName} failed`);
  return {
    model: modelName,
    confidence: 0.5 + Math.random() * 0.5,
    result: Math.random() > 0.5 ? 'Human' : 'AI'
  };
};

class AIModelService {
  static async callModelA() {
    return callModel(MODELS.A.name, MODELS.A.delay, MODELS.A.successRate);
  }

  static async callModelB() {
    return callModel(MODELS.B.name, MODELS.B.delay, MODELS.B.successRate);
  }

  static async callModelC() {
    return callModel(MODELS.C.name, MODELS.C.delay, MODELS.C.successRate);
  }
}

module.exports = AIModelService;