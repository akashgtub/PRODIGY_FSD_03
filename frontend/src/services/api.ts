import axios from 'axios';
import { DashboardStats, Product, Vendor, User, Order, Transaction } from '../types';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const apiService = {
  // Dashboard Statistics
  getDashboardStats: async (): Promise<DashboardStats> => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  // Product Management
  getProducts: async (params: any = {}): Promise<Product[]> => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  createProduct: async (product: Partial<Product>): Promise<any> => {
    const response = await api.post('/products', product);
    return response.data;
  },

  updateProduct: async (id: string, product: Partial<Product>): Promise<any> => {
    const response = await api.put(`/products/${id}`, product);
    return response.data;
  },

  deleteProduct: async (id: string): Promise<any> => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  // Vendor Management
  getVendors: async (): Promise<Vendor[]> => {
    const response = await api.get('/vendors');
    return response.data;
  },

  getVendorProducts: async (vendorId: string): Promise<Product[]> => {
    const response = await api.get(`/vendors/${vendorId}/products`);
    return response.data;
  },

  // Transaction Management
  getTransactions: async (): Promise<Transaction[]> => {
    const response = await api.get('/transactions');
    return response.data;
  },

  login: async (credentials: any) => {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
    return response.data;
  },

  register: async (data: any) => {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, data);
    return response.data;
  },

  // User Management
  getUsers: async (): Promise<User[]> => {
    const response = await api.get('/users');
    return response.data;
  },

  // Order Management
  getOrders: async (): Promise<Order[]> => {
    const response = await api.get('/orders');
    return response.data;
  },

  placeOrder: async (orderData: any): Promise<any> => {
    const response = await api.post('/orders/place', orderData);
    return response.data;
  },

  updateOrderStatus: async (orderId: string, status: string): Promise<any> => {
    const response = await api.put(`/orders/${orderId}`, { status });
    return response.data;
  },

  // Sales Insights
  getAiInsights: async (): Promise<any> => {
    const response = await api.get('/analytics/ai-insights');
    return response.data;
  },

  // Search
  searchProducts: async (q: string): Promise<Product[]> => {
    const response = await api.get('/products/search', { params: { q } });
    return response.data;
  },

  // Generate Sample Data
  generateSampleData: async () => {
    const response = await api.post('/database/generate-sample-data');
    return response.data;
  },

  // Health Check
  healthCheck: async () => {
    const response = await api.get('/health', { baseURL: 'http://localhost:8000' });
    return response.data;
  }
};
