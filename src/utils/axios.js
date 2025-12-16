import axios from 'axios';

// Fetch the API URL from environment variables or fallback to default
const RAW_API_URL = import.meta.env.VITE_API_URL;
const API_URL =
  RAW_API_URL && RAW_API_URL.length > 0
    ? RAW_API_URL
    : 'https://backend-2-tawny.vercel.app/api';

https: if (!RAW_API_URL) {
  // Helpful console error to guide developers if env var is missing
  console.error(
    'VITE_API_URL is not defined. Falling back to',
    API_URL,
    '\nSet VITE_API_URL in frontend/.env to avoid this message.'
  );
}

// Create an axios instance with the base URL and default headers
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // do not set withCredentials here unless you rely on cookies; keep requests simple
});

// Add token to requests
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token'); // Get the token from localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Add the token to Authorization header
    }
    return config; // Return the modified config
  },
  error => {
    // Handle the error in case the request is not successful
    return Promise.reject(error);
  }
);

// Optionally add an interceptor for responses to handle errors globally
api.interceptors.response.use(
  response => response, // Return the response if successful
  error => {
    // Handle errors globally (like logging out if the token is invalid)
    if (error.response && error.response.status === 401) {
      // Unauthorized error, possibly invalid token
      localStorage.removeItem('token'); // Remove token from localStorage
      window.location.href = '/login'; // Redirect to login page
    }
    // If baseURL or network is misconfigured axios will surface a Network Error.
    if (error.message && error.message.includes('Network Error')) {
      console.error(
        'Network Error: check VITE_API_URL and backend availability',
        error
      );
    }
    return Promise.reject(error); // Reject the error so it can be handled later
  }
);

export default api;
