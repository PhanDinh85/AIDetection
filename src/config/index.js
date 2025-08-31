const CONFIG = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Model configurations
  MODELS: {
    A: { name: 'ModelA', delay: 1000, successRate: 0.9 },
    B: { name: 'ModelB', delay: 2000, successRate: 0.7 },
    C: { name: 'ModelC', delay: 3000, successRate: 0.95 }
  },
  
  // Business logic constants
  INTERVIEW_QUESTIONS: [
    "Tell me about yourself",
    "Why this company?",
    "Greatest weakness?", 
    "Describe a challenge you solved",
    "Where do you see yourself in 5 years?"
  ]
};

module.exports = CONFIG;