const logger = require('./logger');

class ResponseHelper {
  /**
   * Tạo response thành công chuẩn
   */
  static success(res, data, message = 'Success') {
    return res.status(200).json({
      success: true,
      message,
      data,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Tạo error response chuẩn  
   */
  static error(res, statusCode = 500, message = 'Internal Server Error', error = null) {
    logger.error(`HTTP ${statusCode}: ${message}${error ? ` - ${error}` : ''}`);
    
    return res.status(statusCode).json({
      success: false,
      message,
      error: error || undefined,
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = ResponseHelper;