// client/src/pages/projects/ProjectListPage.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box, Button, Card, CardContent, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper, Chip,
  IconButton, TextField, MenuItem, Grid, Pagination, CircularProgress,
  LinearProgress, Tooltip
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  Visibility as ViewIcon, FolderOpen as ProjectIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { getProjects, deleteProject, clearError, clearSuccess } from '../../store/slices/projectSlice';

const STATUS_COLORS = {
  'planning':         'default',
  'design-review':    'info',
  'approval-pending': 'warning',
  'approved':         'success',
  'in-progress':      'primary',
  'on-hold':          'warning',
  'completed':        'success',
  'cancelled':        'error',
};

const STATUS_LABELS = {
  'planning':         'Planning',
  'design-review':    'Design Review',
  'approval-pending': 'Approval Pending',
  'approved':         'Approved',
  'in-progress':      'In Progress',
  'on-hold':          'On Hold',
  'completed':        'Completed',
  'cancelled':        'Cancelled',
};

const TYPE_LABELS = {
  'residential':    'Residential',
  'commercial':     'Commercial',
  'industrial':     'Industrial',
  'infrastructure': 'Infrastructure',
  'interior':       'Interior',
  'renovation':     'Renovation',
  'other':          'Other',
};

const formatCurrency = (value) => {
  if (!value) return '—';
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000)   return `₹${(value / 100000).toFixed(2)} L`;
  return `₹${value.toLocaleString('en-IN')}`;
};

const ProjectListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { projects, isLoading, error, success, totalPages } = useSelector((state) => state.projects);

  const [filters, setFilters] = useState({ search: '', status: '', type: '', page: 1, limit: 10 });

  useEffect(() => {
    dispatch(getProjects(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    if (error)   { toast.error(error);  dispatch(clearError()); }
    if (success) { toast.success('Done'); dispatch(clearSuccess()); }
  }, [error, success, dispatch]);

  const handleFilterChange = (field, value) => setFilters({ ...filters, [field]: value, page: 1 });
  const handlePageChange   = (_, value)      => setFilters({ ...filters, page: value });

  const handleDelete = (id) => {
    if (window.confirm('Delete this project? This will also archive all related documents.')) {
      dispatch(deleteProject(id));
    }
  };

  if (isLoading && projects.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Projects</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/projects/new')}>
          New Project
        </Button>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth size="small" label="Search"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                fullWidth select size="small" label="Status"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <MenuItem value="">All Statuses</MenuItem>
                {Object.entries(STATUS_LABELS).map(([val, label]) => (
                  <MenuItem key={val} value={val}>{label}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                fullWidth select size="small" label="Type"
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <MenuItem value="">All Types</MenuItem>
                {Object.entries(TYPE_LABELS).map(([val, label]) => (
                  <MenuItem key={val} value={val}>{label}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button fullWidth variant="outlined" onClick={() => setFilters({ search: '', status: '', type: '', page: 1, limit: 10 })}>
                Clear
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell><strong>Code</strong></TableCell>
              <TableCell><strong>Project Name</strong></TableCell>
              <TableCell><strong>Client</strong></TableCell>
              <TableCell><strong>Type</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Budget</strong></TableCell>
              <TableCell><strong>Progress</strong></TableCell>
              <TableCell><strong>Manager</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projects.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <ProjectIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
                  <Typography color="text.secondary">No projects found</Typography>
                </TableCell>
              </TableRow>
            ) : (
              projects.map((project) => (
                <TableRow key={project._id} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold" color="primary">
                      {project.projectCode}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="medium">
                      {project.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {project.client?.name || '—'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                      {TYPE_LABELS[project.type] || project.type}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={STATUS_LABELS[project.status] || project.status}
                      color={STATUS_COLORS[project.status] || 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {formatCurrency(project.budget?.approvedBudget || project.budget?.estimatedCost)}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ minWidth: 120 }}>
                    <Box>
                      <LinearProgress
                        variant="determinate"
                        value={project.overallProgress || 0}
                        sx={{ height: 6, borderRadius: 3, mb: 0.5 }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {project.overallProgress || 0}%
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {project.projectManager?.name || '—'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="View">
                      <IconButton size="small" onClick={() => navigate(`/projects/${project._id}`)}>
                        <ViewIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => navigate(`/projects/${project._id}/edit`)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" color="error" onClick={() => handleDelete(project._id)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination count={totalPages} page={filters.page} onChange={handlePageChange} color="primary" />
        </Box>
      )}
    </Box>
  );
};

export default ProjectListPage;
