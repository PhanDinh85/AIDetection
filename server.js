require('dotenv').config();
const app = require('./src/app');
const { PORT } = require('./src/config');
const logger = require('./src/utils/logger');

const startServer = () => {
  app.listen(PORT, () => {
    logger.success(`🚀 AI Detection API running on port ${PORT}`);
    logger.info(`📖 Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info(`🔗 Health check: http://localhost:${PORT}/health`);
  });
};

const shutdown = (signal) => {
  logger.info(`📴 Received ${signal}. Shutting down gracefully...`);
  process.exit(0);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

startServer();