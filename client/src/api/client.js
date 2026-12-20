import axios from 'axios';

/**
 * One shared axios instance for the whole app.
 * The NestJS API wraps responses as { success, data } — we unwrap `data` here,
 * so every API function simply resolves with the useful payload.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response.data?.data ?? response.data,
  (error) => {
    const message = error.response?.data?.message ?? error.message ?? 'Something went wrong';
    // Validation errors arrive as an array of messages
    return Promise.reject(new Error(Array.isArray(message) ? message.join(', ') : message));
  },
);

export default api;
