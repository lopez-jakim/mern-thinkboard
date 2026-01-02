// Native fetch API wrapper to replace Axios
// Provides a consistent API for making HTTP requests

// Determine base URL based on environment (development vs production)
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api";

/**
 * Helper function to handle fetch responses
 * Automatically parses JSON and throws errors for non-OK responses
 * @param {Response} response - The fetch response object
 * @returns {Promise<any>} Parsed JSON data
 * @throws {Error} If response is not OK, throws error with status and data
 */
const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  
  if (!response.ok) {
    // Create error object similar to Axios error structure
    const error = new Error(response.statusText || "Request failed");
    error.response = {
      status: response.status,
      data: data,
    };
    throw error;
  }
  
  return data;
};

/**
 * API object with methods for HTTP requests (GET, POST, PUT, DELETE)
 * Mimics the Axios API interface for easier migration
 */
const api = {
  /**
   * GET request
   * @param {string} endpoint - API endpoint (relative to BASE_URL)
   * @param {object} options - Additional fetch options
   * @returns {Promise<any>} Response data
   */
  get: async (endpoint, options = {}) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });
    return handleResponse(response);
  },

  /**
   * POST request
   * @param {string} endpoint - API endpoint (relative to BASE_URL)
   * @param {object} data - Request body data
   * @param {object} options - Additional fetch options
   * @returns {Promise<any>} Response data
   */
  post: async (endpoint, data, options = {}) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(data),
      ...options,
    });
    return handleResponse(response);
  },

  /**
   * PUT request
   * @param {string} endpoint - API endpoint (relative to BASE_URL)
   * @param {object} data - Request body data
   * @param {object} options - Additional fetch options
   * @returns {Promise<any>} Response data
   */
  put: async (endpoint, data, options = {}) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(data),
      ...options,
    });
    return handleResponse(response);
  },

  /**
   * DELETE request
   * @param {string} endpoint - API endpoint (relative to BASE_URL)
   * @param {object} options - Additional fetch options
   * @returns {Promise<any>} Response data
   */
  delete: async (endpoint, options = {}) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });
    return handleResponse(response);
  },
};

export default api;
