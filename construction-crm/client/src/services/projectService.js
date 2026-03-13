// client/src/services/projectService.js

import api from './api';

const projectService = {
  getProjects: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/projects${queryString ? `?${queryString}` : ''}`);
    return response.data;
  },

  getProject: async (id) => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },

  createProject: async (projectData) => {
    const response = await api.post('/projects', projectData);
    return response.data;
  },

  updateProject: async (id, projectData) => {
    const response = await api.put(`/projects/${id}`, projectData);
    return response.data;
  },

  deleteProject: async (id) => {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  },

  assignTeam: async (id, teamData) => {
    const response = await api.put(`/projects/${id}/team`, teamData);
    return response.data;
  },

  addMilestone: async (id, milestoneData) => {
    const response = await api.post(`/projects/${id}/milestones`, milestoneData);
    return response.data;
  },

  updateMilestone: async (id, milestoneId, milestoneData) => {
    const response = await api.put(`/projects/${id}/milestones/${milestoneId}`, milestoneData);
    return response.data;
  },

  deleteMilestone: async (id, milestoneId) => {
    const response = await api.delete(`/projects/${id}/milestones/${milestoneId}`);
    return response.data;
  },

  addNote: async (id, content) => {
    const response = await api.post(`/projects/${id}/notes`, { content });
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/projects/stats/overview');
    return response.data;
  },
};

export default projectService;
