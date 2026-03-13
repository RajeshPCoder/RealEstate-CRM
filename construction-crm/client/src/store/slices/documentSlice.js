// client/src/store/slices/documentSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import documentService from '../../services/documentService';

export const getDocuments = createAsyncThunk(
  'documents/getDocuments',
  async (params, { rejectWithValue }) => {
    try {
      return await documentService.getDocuments(params);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch documents');
    }
  }
);

export const getDocument = createAsyncThunk(
  'documents/getDocument',
  async (id, { rejectWithValue }) => {
    try {
      return await documentService.getDocument(id);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch document');
    }
  }
);

export const createDocument = createAsyncThunk(
  'documents/createDocument',
  async (documentData, { rejectWithValue }) => {
    try {
      return await documentService.createDocument(documentData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create document');
    }
  }
);

export const updateDocument = createAsyncThunk(
  'documents/updateDocument',
  async ({ id, documentData }, { rejectWithValue }) => {
    try {
      return await documentService.updateDocument(id, documentData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update document');
    }
  }
);

export const archiveDocument = createAsyncThunk(
  'documents/archiveDocument',
  async (id, { rejectWithValue }) => {
    try {
      await documentService.archiveDocument(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to archive document');
    }
  }
);

export const deleteDocument = createAsyncThunk(
  'documents/deleteDocument',
  async (id, { rejectWithValue }) => {
    try {
      await documentService.deleteDocument(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete document');
    }
  }
);

export const getExpiringDocuments = createAsyncThunk(
  'documents/getExpiring',
  async (days, { rejectWithValue }) => {
    try {
      return await documentService.getExpiringDocuments(days);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch expiring documents');
    }
  }
);

const initialState = {
  documents: [],
  currentDocument: null,
  expiringDocuments: [],
  totalPages: 1,
  currentPage: 1,
  total: 0,
  isLoading: false,
  error: null,
  success: false,
};

const documentSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    clearError:           (state) => { state.error = null; },
    clearSuccess:         (state) => { state.success = false; },
    clearCurrentDocument: (state) => { state.currentDocument = null; },
  },
  extraReducers: (builder) => {
    const pending  = (state) => { state.isLoading = true; state.error = null; };
    const rejected = (state, action) => { state.isLoading = false; state.error = action.payload; };

    builder
      .addCase(getDocuments.pending, pending)
      .addCase(getDocuments.fulfilled, (state, action) => {
        state.isLoading  = false;
        state.documents  = action.payload.data;
        state.totalPages = action.payload.totalPages || 1;
        state.currentPage= action.payload.currentPage || 1;
        state.total      = action.payload.total || 0;
      })
      .addCase(getDocuments.rejected, rejected);

    builder
      .addCase(getDocument.pending, pending)
      .addCase(getDocument.fulfilled, (state, action) => {
        state.isLoading       = false;
        state.currentDocument = action.payload.data;
      })
      .addCase(getDocument.rejected, rejected);

    builder
      .addCase(createDocument.pending, pending)
      .addCase(createDocument.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        state.documents.unshift(action.payload.data);
      })
      .addCase(createDocument.rejected, rejected);

    builder
      .addCase(updateDocument.pending, pending)
      .addCase(updateDocument.fulfilled, (state, action) => {
        state.isLoading       = false;
        state.success         = true;
        state.currentDocument = action.payload.data;
        const idx = state.documents.findIndex(d => d._id === action.payload.data._id);
        if (idx !== -1) state.documents[idx] = action.payload.data;
      })
      .addCase(updateDocument.rejected, rejected);

    builder
      .addCase(archiveDocument.pending, pending)
      .addCase(archiveDocument.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        state.documents = state.documents.filter(d => d._id !== action.payload);
      })
      .addCase(archiveDocument.rejected, rejected);

    builder
      .addCase(deleteDocument.pending, pending)
      .addCase(deleteDocument.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        state.documents = state.documents.filter(d => d._id !== action.payload);
      })
      .addCase(deleteDocument.rejected, rejected);

    builder
      .addCase(getExpiringDocuments.pending, pending)
      .addCase(getExpiringDocuments.fulfilled, (state, action) => {
        state.isLoading          = false;
        state.expiringDocuments  = action.payload.data;
      })
      .addCase(getExpiringDocuments.rejected, rejected);
  },
});

export const { clearError, clearSuccess, clearCurrentDocument } = documentSlice.actions;
export default documentSlice.reducer;
