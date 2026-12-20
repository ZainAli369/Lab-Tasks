import api from './client';

export const getProducts = (category) =>
  api.get('/products', { params: category ? { category } : {} });

export const getProduct = (id) => api.get(`/products/${id}`);

export const getCategories = () => api.get('/categories');
