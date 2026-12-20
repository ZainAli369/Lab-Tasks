import api from './client';

/** Checks out the current cart. details = { customerName, email, address } */
export const placeOrder = (details) => api.post('/orders', details);

export const getOrder = (id) => api.get(`/orders/${id}`);
