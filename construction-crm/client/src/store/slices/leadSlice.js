// client/src/store/slices/leadSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import leadService from '../../services/leadService';

// Async thunks
export const getLeads = createAsyncThunk(
  'leads/getLeads',
  async (params, { rejectWithValue }) => {
    try {
      const data = await leadService.getLeads(params);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch leads'
      );
    }
  }
);

export const getLead = createAsyncThunk(
  'leads/getLead',
  async (id, { rejectWithValue }) => {
    try {
      const data = await leadService.getLead(id);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch lead'
      );
    }
  }
);

export const createLead = createAsyncThunk(
  'leads/createLead',
  async (leadData, { rejectWithValue }) => {
    try {
      const data = await leadService.createLead(leadData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create lead'
      );
    }
  }
);

export const updateLead = createAsyncThunk(
  'leads/updateLead',
  async ({ id, leadData }, { rejectWithValue }) => {
    try {
      const data = await leadService.updateLead(id, leadData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update lead'
      );
    }
  }
);

export const deleteLead = createAsyncThunk(
  'leads/deleteLead',
  async (id, { rejectWithValue }) => {
    try {
      await leadService.deleteLead(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete lead'
      );
    }
  }
);

export const addInteraction = createAsyncThunk(
  'leads/addInteraction',
  async ({ id, interactionData }, { rejectWithValue }) => {
    try {
      const data = await leadService.addInteraction(id, interactionData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to add interaction'
      );
    }
  }
);

export const convertToClient = createAsyncThunk(
  'leads/convertToClient',
  async ({ id, clientData }, { rejectWithValue }) => {
    try {
      const data = await leadService.convertToClient(id, clientData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to convert lead'
      );
    }
  }
);

export const getLeadPipeline = createAsyncThunk(
  'leads/getLeadPipeline',
  async (_, { rejectWithValue }) => {
    try {
      const data = await leadService.getLeadPipeline();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch pipeline'
      );
    }
  }
);

export const getOverdueFollowUps = createAsyncThunk(
  'leads/getOverdueFollowUps',
  async (_, { rejectWithValue }) => {
    try {
      const data = await leadService.getOverdueFollowUps();
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch overdue follow-ups'
      );
    }
  }
);

// Initial state
const initialState = {
  leads: [],
  currentLead: null,
  pipeline: [],
  overdueFollowUps: [],
  totalPages: 1,
  currentPage: 1,
  total: 0,
  isLoading: false,
  error: null,
  success: false
};

// Slice
const leadSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
    clearCurrentLead: (state) => {
      state.currentLead = null;
    }
  },
  extraReducers: (builder) => {
    // Get Leads
    builder
      .addCase(getLeads.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getLeads.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leads = action.payload.data;
        state.totalPages = action.payload.totalPages || 1;
        state.currentPage = action.payload.currentPage || 1;
        state.total = action.payload.total || 0;
      })
      .addCase(getLeads.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Get Lead
    builder
      .addCase(getLead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getLead.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentLead = action.payload.data;
      })
      .addCase(getLead.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Create Lead
    builder
      .addCase(createLead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createLead.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leads.unshift(action.payload.data);
        state.success = true;
      })
      .addCase(createLead.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Update Lead
    builder
      .addCase(updateLead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateLead.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.leads.findIndex(lead => lead._id === action.payload.data._id);
        if (index !== -1) {
          state.leads[index] = action.payload.data;
        }
        state.currentLead = action.payload.data;
        state.success = true;
      })
      .addCase(updateLead.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Delete Lead
    builder
      .addCase(deleteLead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteLead.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leads = state.leads.filter(lead => lead._id !== action.payload);
        state.success = true;
      })
      .addCase(deleteLead.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Add Interaction
    builder
      .addCase(addInteraction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addInteraction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentLead = action.payload.data;
        state.success = true;
      })
      .addCase(addInteraction.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Convert to Client
    builder
      .addCase(convertToClient.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(convertToClient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leads = state.leads.filter(lead => lead._id !== action.payload.lead._id);
        state.success = true;
      })
      .addCase(convertToClient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Get Lead Pipeline
    builder
      .addCase(getLeadPipeline.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getLeadPipeline.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pipeline = action.payload.data;
      })
      .addCase(getLeadPipeline.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Get Overdue Follow-ups
    builder
      .addCase(getOverdueFollowUps.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getOverdueFollowUps.fulfilled, (state, action) => {
        state.isLoading = false;
        state.overdueFollowUps = action.payload.data;
      })
      .addCase(getOverdueFollowUps.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  }
});

export const { clearError, clearSuccess, clearCurrentLead } = leadSlice.actions;
export default leadSlice.reducer;
