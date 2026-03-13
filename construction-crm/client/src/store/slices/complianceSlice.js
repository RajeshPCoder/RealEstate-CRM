// client/src/store/slices/complianceSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import complianceService from '../../services/complianceService';

export const getComplianceOverview = createAsyncThunk(
  'compliance/getOverview',
  async (_, { rejectWithValue }) => {
    try {
      return await complianceService.getComplianceOverview();
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch compliance overview');
    }
  }
);

const initialState = {
  summary: null,
  alerts: {
    expired: [],
    critical: [],
    warning: [],
    watch: [],
    missingExpiry: [],
    expiring: [],
  },
  projects: {
    approvalPending: [],
    approved: [],
    all: [],
  },
  isLoading: false,
  error: null,
};

const complianceSlice = createSlice({
  name: 'compliance',
  initialState,
  reducers: {
    clearComplianceError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getComplianceOverview.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getComplianceOverview.fulfilled, (state, action) => {
        state.isLoading = false;
        state.summary = action.payload.summary;
        state.alerts = action.payload.alerts;
        state.projects = action.payload.projects;
      })
      .addCase(getComplianceOverview.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearComplianceError } = complianceSlice.actions;
export default complianceSlice.reducer;
