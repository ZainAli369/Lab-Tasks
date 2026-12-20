import api from './client';

/** data = { firstName, lastName, email, phone?, password } */
export const signup = (data) => api.post('/auth/signup', data);

export const login = (email, password) => api.post('/auth/login', { email, password });
