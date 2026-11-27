import api from './api';

export const clipService = {
  async getProjectClips(projectId) {
    const response = await api.get(`/projects/${projectId}/clips`);
    return response.data;
  },

  async getClipById(clipId) {
    const response = await api.get(`/clips/${clipId}`);
    return response.data;
  },

  async updateClip(clipId, updates) {
    const response = await api.patch(`/clips/${clipId}`, updates);
    return response.data;
  },

  async regenerateClip(clipId) {
    const response = await api.post(`/clips/${clipId}/regenerate`);
    return response.data;
  },

  async deleteClip(clipId) {
    const response = await api.delete(`/clips/${clipId}`);
    return response.data;
  },

  getDownloadUrl(clipId) {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';
    const token = localStorage.getItem('token');
    return `${baseUrl}/clips/${clipId}/download${token ? `?token=${token}` : ''}`;
  },

  async downloadClip(clipId, filename = 'clip.mp4') {
    const response = await api.get(`/clips/${clipId}/download`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  }
};

