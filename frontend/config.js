// Frontend Configuration
export const API_CONFIG = {
  // Development: Use localhost for backend testing
  DEV: 'http://localhost:8000',
  // Production: Your deployed GigShield API
  PROD: 'https://api.gigshield.dev',
  // Staging: Testing environment
  STAGING: 'https://staging-api.gigshield.dev',
};

// Get current environment (can override with REACT_APP_ENV env var)
export const getCurrentEnvironment = () => {
  const env = process.env.REACT_APP_ENV || 'DEV';
  return API_CONFIG[env] || API_CONFIG.DEV;
};

// Fetch configuration
export const FETCH_CONFIG = {
  TIMEOUT: 5000, // 5 seconds
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000, // milliseconds
};

// Update Check Configuration
export const UPDATE_CONFIG = {
  CHECK_INTERVAL: 86400000, // 24 hours
  CURRENT_VERSION: '1.0.0',
  MIN_REQUIRED_VERSION: '0.9.0',
};
