/**
 * Configuration module for crispy-tribble
 */

require('dotenv').config();

module.exports = {
  environment: process.env.NODE_ENV || 'development',
  debug: process.env.DEBUG === 'true',
  port: process.env.PORT || 3000,
  apiUrl: process.env.API_URL || 'http://localhost:3000',
  logLevel: process.env.LOG_LEVEL || 'info',
};
