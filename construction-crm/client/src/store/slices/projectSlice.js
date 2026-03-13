// client/src/store/slices/projectSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import projectService from '../../services/projectService';

export const getProjects = createAsyncThunk(
  'projects/getProjects',
  async (params, { rejectWithValue }) => {
    try {
      return await projectService.getProjects(params);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch projects');
    }
  }
);

export const getProject = createAsyncThunk(
  'projects/getProject',
  async (id, { rejectWithValue }) => {
    try {
      return await projectService.getProject(id);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch project');
    }
  }
);

export const createProject = createAsyncThunk(
  'projects/createProject',
  async (projectData, { rejectWithValue }) => {
    try {
      return await projectService.createProject(projectData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create project');
    }
  }
);

export const updateProject = createAsyncThunk(
  'projects/updateProject',
  async ({ id, projectData }, { rejectWithValue }) => {
    try {
      return await projectService.updateProject(id, projectData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update project');
    }
  }
);

export const deleteProject = createAsyncThunk(
  'projects/deleteProject',
  async (id, { rejectWithValue }) => {
    try {
      await projectService.deleteProject(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete project');
    }
  }
);

export const assignTeam = createAsyncThunk(
  'projects/assignTeam',
  async ({ id, teamData }, { rejectWithValue }) => {
    try {
      return await projectService.assignTeam(id, teamData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to assign team');
    }
  }
);

export const addMilestone = createAsyncThunk(
  'projects/addMilestone',
  async ({ id, milestoneData }, { rejectWithValue }) => {
    try {
      return await projectService.addMilestone(id, milestoneData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add milestone');
    }
  }
);

export const updateMilestone = createAsyncThunk(
  'projects/updateMilestone',
  async ({ id, milestoneId, milestoneData }, { rejectWithValue }) => {
    try {
      return await projectService.updateMilestone(id, milestoneId, milestoneData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update milestone');
    }
  }
);

export const deleteMilestone = createAsyncThunk(
  'projects/deleteMilestone',
  async ({ id, milestoneId }, { rejectWithValue }) => {
    try {
      return await projectService.deleteMilestone(id, milestoneId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete milestone');
    }
  }
);

export const addProjectNote = createAsyncThunk(
  'projects/addNote',
  async ({ id, content }, { rejectWithValue }) => {
    try {
      return await projectService.addNote(id, content);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add note');
    }
  }
);

export const getProjectStats = createAsyncThunk(
  'projects/getStats',
  async (_, { rejectWithValue }) => {
    try {
      return await projectService.getStats();
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stats');
    }
  }
);

const initialState = {
  projects: [],
  currentProject: null,
  stats: null,
  totalPages: 1,
  currentPage: 1,
  total: 0,
  isLoading: false,
  error: null,
  success: false,
};

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    clearError:          (state) => { state.error = null; },
    clearSuccess:        (state) => { state.success = false; },
    clearCurrentProject: (state) => { state.currentProject = null; },
  },
  extraReducers: (builder) => {
    const pending   = (state) => { state.isLoading = true; state.error = null; };
    const rejected  = (state, action) => { state.isLoading = false; state.error = action.payload; };

    builder
      .addCase(getProjects.pending, pending)
      .addCase(getProjects.fulfilled, (state, action) => {
        state.isLoading  = false;
        state.projects   = action.payload.data;
        state.totalPages = action.payload.totalPages || 1;
        state.currentPage= action.payload.currentPage || 1;
        state.total      = action.payload.total || 0;
      })
      .addCase(getProjects.rejected, rejected);

    builder
      .addCase(getProject.pending, pending)
      .addCase(getProject.fulfilled, (state, action) => {
        state.isLoading      = false;
        state.currentProject = action.payload.data;
      })
      .addCase(getProject.rejected, rejected);

    builder
      .addCase(createProject.pending, pending)
      .addCase(createProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        state.projects.unshift(action.payload.data);
      })
      .addCase(createProject.rejected, rejected);

    builder
      .addCase(updateProject.pending, pending)
      .addCase(updateProject.fulfilled, (state, action) => {
        state.isLoading      = false;
        state.success        = true;
        state.currentProject = action.payload.data;
        const idx = state.projects.findIndex(p => p._id === action.payload.data._id);
        if (idx !== -1) state.projects[idx] = action.payload.data;
      })
      .addCase(updateProject.rejected, rejected);

    builder
      .addCase(deleteProject.pending, pending)
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        state.projects  = state.projects.filter(p => p._id !== action.payload);
      })
      .addCase(deleteProject.rejected, rejected);

    builder
      .addCase(assignTeam.pending, pending)
      .addCase(assignTeam.fulfilled, (state, action) => {
        state.isLoading      = false;
        state.success        = true;
        state.currentProject = action.payload.data;
      })
      .addCase(assignTeam.rejected, rejected);

    builder
      .addCase(addMilestone.pending, pending)
      .addCase(addMilestone.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        if (state.currentProject) {
          state.currentProject.milestones = action.payload.data;
        }
      })
      .addCase(addMilestone.rejected, rejected);

    builder
      .addCase(updateMilestone.pending, pending)
      .addCase(updateMilestone.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        if (state.currentProject) {
          state.currentProject.milestones = action.payload.data;
        }
      })
      .addCase(updateMilestone.rejected, rejected);

    builder
      .addCase(deleteMilestone.pending, pending)
      .addCase(deleteMilestone.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        if (state.currentProject) {
          state.currentProject.milestones = action.payload.data;
        }
      })
      .addCase(deleteMilestone.rejected, rejected);

    builder
      .addCase(addProjectNote.pending, pending)
      .addCase(addProjectNote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.success   = true;
        if (state.currentProject) {
          state.currentProject.notes = action.payload.data;
        }
      })
      .addCase(addProjectNote.rejected, rejected);

    builder
      .addCase(getProjectStats.pending, pending)
      .addCase(getProjectStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats     = action.payload.data;
      })
      .addCase(getProjectStats.rejected, rejected);
  },
});

export const { clearError, clearSuccess, clearCurrentProject } = projectSlice.actions;
export default projectSlice.reducer;
