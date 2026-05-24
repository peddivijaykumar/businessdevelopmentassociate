import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

const getAuthToken = () => localStorage.getItem('token')

const apiClient = axios.create({
  baseURL: API_URL,
})

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth APIs
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
}

// Lead APIs
export const leadAPI = {
  createLead: (data) => apiClient.post('/leads', data),
  getLeads: (params) => apiClient.get('/leads', { params }),
  getLead: (id) => apiClient.get(`/leads/${id}`),
  updateLead: (id, data) => apiClient.put(`/leads/${id}`, data),
  deleteLead: (id) => apiClient.delete(`/leads/${id}`),
}

// Sales APIs
export const salesAPI = {
  createSale: (data) => apiClient.post('/sales', data),
  getSales: (params) => apiClient.get('/sales', { params }),
  getSale: (id) => apiClient.get(`/sales/${id}`),
  updateSale: (id, data) => apiClient.put(`/sales/${id}`, data),
  deleteSale: (id) => apiClient.delete(`/sales/${id}`),
}

// Communication APIs
export const communicationAPI = {
  createCommunication: (data) => apiClient.post('/communications', data),
  getCommunications: (params) => apiClient.get('/communications', { params }),
  getCommunication: (id) => apiClient.get(`/communications/${id}`),
  updateCommunication: (id, data) => apiClient.put(`/communications/${id}`, data),
  deleteCommunication: (id) => apiClient.delete(`/communications/${id}`),
}

// Performance APIs
export const performanceAPI = {
  getMetrics: (params) => apiClient.get('/performance', { params }),
  getPerformance: (id) => apiClient.get(`/performance/${id}`),
  calculatePerformance: (userId) => apiClient.post(`/performance/${userId}/calculate`),
}

// Team APIs
export const teamAPI = {
  getTeamMembers: () => apiClient.get('/team'),
  getTeamMember: (id) => apiClient.get(`/team/${id}`),
  updateTeamMember: (id, data) => apiClient.put(`/team/${id}`, data),
  deactivateTeamMember: (id) => apiClient.put(`/team/${id}/deactivate`),
}

export default apiClient
