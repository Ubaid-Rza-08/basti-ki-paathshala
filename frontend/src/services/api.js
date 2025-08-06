import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log('Making request to:', config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const applicationAPI = {
  // Create new application
  createApplication: (applicationData) => 
    api.post('/applications', applicationData),

  // Get all applications
  getAllApplications: () => 
    api.get('/applications'),

  // Get application by ID
  getApplicationById: (id) => 
    api.get(`/applications/${id}`),

  // Get applications by type
  getApplicationsByType: (type) => 
    api.get(`/applications/type/${type}`),

  // Get applications by status
  getApplicationsByStatus: (status) => 
    api.get(`/applications/status/${status}`),

  // Update application status
  updateApplicationStatus: (id, status) => 
    api.put(`/applications/${id}/status`, { status }),

  // Update entire application
  updateApplication: (id, applicationData) => 
    api.put(`/applications/${id}`, applicationData),

  // Delete application
  deleteApplication: (id) => 
    api.delete(`/applications/${id}`),

  // Search applications by name
  searchApplications: (name) => 
    api.get(`/applications/search?name=${encodeURIComponent(name)}`),

  // Get application statistics
  getStatistics: () => 
    api.get('/applications/statistics'),

  // Get filtered applications
  getFilteredApplications: (type, status) => {
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    if (status) params.append('status', status);
    return api.get(`/applications/filter?${params.toString()}`);
  },

  // Health check
  healthCheck: () => 
    api.get('/applications/health'),
};


