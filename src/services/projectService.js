import api from './api';

export const projectService = {
  async getDashboardStats() {
    const response = await api.get('/projects/dashboard/stats');
    return response.data;
  },

  async getProjects(params = {}) {
    const response = await api.get('/projects', { params });
    return response.data;
  },

  async getProjectById(id) {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },

  async createProject(formData, onProgress) {
    const response = await api.post('/projects', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      }
    });
    return response.data;
  },

  async deleteProject(id) {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  },

  async startProcessing(id) {
    const response = await api.post(`/projects/${id}/process`);
    return response.data;
  },

  async getJobStatus(jobId) {
    const response = await api.get(`/jobs/${jobId}`);
    return response.data;
  },

  async cancelJob(jobId) {
    const response = await api.post(`/jobs/${jobId}/cancel`);
    return response.data;
  }
};

