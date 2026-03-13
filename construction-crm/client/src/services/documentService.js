// client/src/services/documentService.js

import api from './api';

const documentService = {
  getDocuments: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/documents${queryString ? `?${queryString}` : ''}`);
    return response.data;
  },

  getDocument: async (id) => {
    const response = await api.get(`/documents/${id}`);
    return response.data;
  },

  createDocument: async (documentData) => {
    const response = await api.post('/documents', documentData);
    return response.data;
  },

  updateDocument: async (id, documentData) => {
    const response = await api.put(`/documents/${id}`, documentData);
    return response.data;
  },

  archiveDocument: async (id) => {
    const response = await api.put(`/documents/${id}/archive`);
    return response.data;
  },

  deleteDocument: async (id) => {
    const response = await api.delete(`/documents/${id}`);
    return response.data;
  },

  getExpiringDocuments: async (days = 30) => {
    const response = await api.get(`/documents/expiring?days=${days}`);
    return response.data;
  },
};

export default documentService;
