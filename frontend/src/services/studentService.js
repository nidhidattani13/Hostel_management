import api from './api';

const studentService = {
  getHostels: (params) => api.get('/hostels', { params }),
  getHostel: (id) => api.get(`/hostels/${id}`),
  apply: (hostelId, payload) => api.post(`/hostels/${hostelId}/apply`, payload),
  getApplication: (id) => api.get(`/applications/${id}`),
  getApplicationByHostel: (hostelId) => api.get(`/hostels/${hostelId}/applications`)
};

export default studentService;
