import api from './api';

const adminService = {
  login: (email, password) => api.post('/admin/login', { email, password }),
  getHostels: () => api.get('/admin/hostels'),
  createHostel: (data) => api.post('/admin/hostels', data),
  updateHostel: (id, data) => api.put(`/admin/hostels/${id}`, data),
  deleteHostel: (id) => api.delete(`/admin/hostels/${id}`),
  getApplications: () => api.get('/admin/applications'),
  updateApplicationStatus: (id, status) => api.patch(`/admin/applications/${id}`, { status }),
  getReports: (params) => api.get('/admin/reports', { params })
};

export default adminService;
