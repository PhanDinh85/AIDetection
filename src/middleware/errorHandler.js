const ResponseHelper = require('../utils/responseHelper');

const errorHandler = (error, req, res, next) => {
  ResponseHelper.error(res, 500, 'Unhandled server error', error.message);
};

module.exports = errorHandler;