import axios from 'axios';
const BASE = 'https://fakestoreapi.com/products';

export const fetchProducts = () => axios.get(BASE);
export const addProduct = (product) => axios.post(BASE, product);
export const updateProduct = (id, product) => axios.put(`${BASE}/${id}`, product);
export const deleteProduct = (id) => axios.delete(`${BASE}/${id}`);
