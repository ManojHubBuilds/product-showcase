// import axios from 'axios';

// const api = axios.create({
//   baseURL: process.env.REACT_APP_API_BASE_URL || '',
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// export const fetchProducts = async ({ search = '', category = '', page = 1, limit = 6 }) => {
//   const params = { search, category, page, limit };
//   const response = await api.get('/api/products', { params });
//   return response.data; // expect { data: [...], pagination: {...} }
// };

// export const fetchProductById = async (id) => {
//   const response = await api.get(`/api/products/${id}`);
//   return response.data; // expect { data: {...} }
// };

// export const submitEnquiry = async (payload) => {
//   const response = await api.post('/api/enquiries', payload);
//   return response.data; // expect { message: "...", data?: {...} }
// };

// export default api;

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetch list of products
export const fetchProducts = async ({ search = '', category = '', page = 1, limit = 6 }) => {
  const params = { search, category, page, limit };
  const response = await api.get('/api/products', { params });

  // Backend returns: { products: [...], pagination: {...} }
  return response.data;
};

// Fetch product by ID
export const fetchProductById = async (id) => {
  const response = await api.get(`/api/products/${id}`);

  // Backend returns the product object directly
  return response.data;
};

// Submit enquiry
export const submitEnquiry = async (payload) => {
  const response = await api.post('/api/enquiries', payload);

  // Backend returns: { message: "...", enquiry: {...} }
  return response.data;
};

export default api;
