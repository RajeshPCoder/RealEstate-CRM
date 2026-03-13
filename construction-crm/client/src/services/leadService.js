// client/src/services/leadService.js

import api from './api';

const leadService = {
  // Get all leads
  getLeads: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/leads${queryString ? `?${queryString}` : ''}`);
    return response.data;
  },

  // Get single lead
  getLead: async (id) => {
    const response = await api.get(`/leads/${id}`);
    return response.data;
  },

  // Create lead
  createLead: async (leadData) => {
    const response = await api.post('/leads', leadData);
    return response.data;
  },

  // Update lead
  updateLead: async (id, leadData) => {
    const response = await api.put(`/leads/${id}`, leadData);
    return response.data;
  },

  // Delete lead
  deleteLead: async (id) => {
    const response = await api.delete(`/leads/${id}`);
    return response.data;
  },

  // Add interaction
  addInteraction: async (id, interactionData) => {
    const response = await api.post(`/leads/${id}/interactions`, interactionData);
    return response.data;
  },

  // Convert lead to client
  convertToClient: async (id, clientData) => {
    const response = await api.post(`/leads/${id}/convert`, clientData);
    return response.data;
  },

  // Get lead pipeline stats
  getLeadPipeline: async () => {
    const response = await api.get('/leads/stats/pipeline');
    return response.data;
  },

  // Get overdue follow-ups
  getOverdueFollowUps: async () => {
    const response = await api.get('/leads/follow-ups/overdue');
    return response.data;
  }
};

export default leadService;
