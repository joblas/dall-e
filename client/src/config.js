// API base URL. Production builds read VITE_API_URL from client/.env.production;
// local dev falls back to the Express server on :8081.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081';
