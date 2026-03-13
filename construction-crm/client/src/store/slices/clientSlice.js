// client/src/store/slices/clientSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import clientService from '../../services/clientService';

// Async thunks
export const getClients = createAsyncThunk(
  'clients/getClients',
  async (params, { rejectWithValue }) => {
    try {
      const data = await clientService.getClients(params);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch clients'
      );
    }
  }
);

export const getClient = createAsyncThunk(
  'clients/getClient',
  async (id, { rejectWithValue }) => {
    try {
      const data = await clientService.getClient(id);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch client'
      );
    }
  }
);

export const createClient = createAsyncThunk(
  'clients/createClient',
  async (clientData, { rejectWithValue }) => {
    try {
      const data = await clientService.createClient(clientData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create client'
      );
    }
  }
);

export const updateClient = createAsyncThunk(
  'clients/updateClient',
  async ({ id, clientData }, { rejectWithValue }) => {
    try {
      const data = await clientService.updateClient(id, clientData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update client'
      );
    }
  }
);

export const deleteClient = createAsyncThunk(
  'clients/deleteClient',
  async (id, { rejectWithValue }) => {
    try {
      await clientService.deleteClient(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete client'
      );
    }
  }
);

export const addClientNote = createAsyncThunk(
  'clients/addClientNote',
  async ({ id, note }, { rejectWithValue }) => {
    try {
      const data = await clientService.addClientNote(id, note);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to add note'
      );
    }
  }
);

export const getClientStats = createAsyncThunk(
  'clients/getClientStats',
  async (_, { rejectWithValue }) => {
    try {
      const data = await clientService.getClientStats();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch stats'
      );
    }
  }
);

// Initial state
const initialState = {
  clients: [],
  currentClient: null,
  stats: null,
  totalPages: 1,
  currentPage: 1,
  total: 0,
  isLoading: false,
  error: null,
  success: false
};

// Slice
const clientSlice = createSlice({
  name: 'clients',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
    clearCurrentClient: (state) => {
      state.currentClient = null;
    }
  },
  extraReducers: (builder) => {
    // Get Clients
    builder
      .addCase(getClients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getClients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clients = action.payload.data;
        state.totalPages = action.payload.totalPages || 1;
        state.currentPage = action.payload.currentPage || 1;
        state.total = action.payload.total || 0;
      })
      .addCase(getClients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Get Client
    builder
      .addCase(getClient.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getClient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentClient = action.payload.data;
      })
      .addCase(getClient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Create Client
    builder
      .addCase(createClient.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createClient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clients.unshift(action.payload.data);
        state.success = true;
      })
      .addCase(createClient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Update Client
    builder
      .addCase(updateClient.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateClient.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.clients.findIndex(client => client._id === action.payload.data._id);
        if (index !== -1) {
          state.clients[index] = action.payload.data;
        }
        state.currentClient = action.payload.data;
        state.success = true;
      })
      .addCase(updateClient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Delete Client
    builder
      .addCase(deleteClient.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteClient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clients = state.clients.filter(client => client._id !== action.payload);
        state.success = true;
      })
      .addCase(deleteClient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Add Client Note
    builder
      .addCase(addClientNote.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addClientNote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentClient = action.payload.data;
        state.success = true;
      })
      .addCase(addClientNote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Get Client Stats
    builder
      .addCase(getClientStats.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getClientStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload.data;
      })
      .addCase(getClientStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  }
});

export const { clearError, clearSuccess, clearCurrentClient } = clientSlice.actions;
export default clientSlice.reducer;
