// API Utilities - Handle all network requests with retry logic
import { getCurrentEnvironment, FETCH_CONFIG, UPDATE_CONFIG } from './config.js';

/**
 * Fetch with automatic retry and timeout handling
 * @param {string} url - API endpoint URL
 * @param {object} options - Fetch options
 * @param {number} retries - Number of retry attempts
 * @returns {Promise<Response>} Fetch response
 */
export const fetchWithRetry = async (url, options = {}, retries = FETCH_CONFIG.MAX_RETRIES) => {
  let lastError = null;
  
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), FETCH_CONFIG.TIMEOUT);
      
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return response;
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        // Exponential backoff: 1s, 2s, 3s...
        const delayMs = FETCH_CONFIG.RETRY_DELAY * attempt;
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
  }
  
  throw new Error(`Failed after ${retries} retries: ${lastError.message}`);
};

/**
 * Check if app update is available
 * @returns {Promise<{updateAvailable: boolean, version: string}>}
 */
export const checkForUpdate = async () => {
  try {
    const endpoint = `${getCurrentEnvironment()}/v1/app/version`;
    const response = await fetchWithRetry(endpoint, { method: 'GET' }, 2);
    const data = await response.json();
    
    const currentVer = UPDATE_CONFIG.CURRENT_VERSION.split('.').map(Number);
    const latestVer = data.version.split('.').map(Number);
    
    // Compare versions: [major, minor, patch]
    const updateAvailable = latestVer[0] > currentVer[0] || 
                           (latestVer[0] === currentVer[0] && latestVer[1] > currentVer[1]) ||
                           (latestVer[0] === currentVer[0] && latestVer[1] === currentVer[1] && latestVer[2] > currentVer[2]);
    
    return {
      updateAvailable,
      version: data.version,
      requiresUpdate: compareVersions(data.version, UPDATE_CONFIG.MIN_REQUIRED_VERSION) > 0,
      changeLog: data.changeLog || 'New features and improvements',
    };
  } catch (error) {
    console.warn('Update check failed (non-critical):', error.message);
    return { updateAvailable: false, version: UPDATE_CONFIG.CURRENT_VERSION };
  }
};

/**
 * Compare two version strings
 * @returns {number} -1 if v1<v2, 0 if equal, 1 if v1>v2
 */
const compareVersions = (v1, v2) => {
  const p1 = v1.split('.').map(Number);
  const p2 = v2.split('.').map(Number);
  
  for (let i = 0; i < Math.max(p1.length, p2.length); i++) {
    const num1 = p1[i] || 0;
    const num2 = p2[i] || 0;
    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }
  return 0;
};

/**
 * Call API endpoint with built-in retry and error handling
 * @param {string} path - API path (e.g., '/v1/claims/verify')
 * @param {object} options - Fetch options
 * @returns {Promise<object>} API response data
 */
export const callAPI = async (path, options = {}) => {
  const url = `${getCurrentEnvironment()}${path}`;
  const response = await fetchWithRetry(url, options);
  return response.json();
};
