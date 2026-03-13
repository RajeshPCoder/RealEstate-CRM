// client/src/pages/leads/LeadListPage.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  TextField,
  MenuItem,
  Grid,
  Pagination,
  CircularProgress
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  TrendingUp as ConvertIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { getLeads, deleteLead, clearError, clearSuccess } from '../../store/slices/leadSlice';

const LeadListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { leads, isLoading, error, success, totalPages, currentPage } = useSelector((state) => state.leads);

  const [filters, setFilters] = useState({
    search: '',
    status: '',
    source: '',
    page: 1,
    limit: 10
  });

  useEffect(() => {
    dispatch(getLeads(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (success) {
      toast.success('Operation successful');
      dispatch(clearSuccess());
    }
  }, [error, success, dispatch]);

  const handleFilterChange = (field, value) => {
    setFilters({ ...filters, [field]: value, page: 1 });
  };

  const handlePageChange = (event, value) => {
    setFilters({ ...filters, page: value });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      dispatch(deleteLead(id));
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'new': 'info',
      'contacted': 'primary',
      'qualified': 'success',
      'proposal-sent': 'warning',
      'negotiation': 'secondary',
      'won': 'success',
      'lost': 'error'
    };
    return colors[status] || 'default';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'low': 'default',
      'medium': 'primary',
      'high': 'warning',
      'urgent': 'error'
    };
    return colors[priority] || 'default';
  };

  if (isLoading && leads.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Leads</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/leads/new')}
        >
          Add Lead
        </Button>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Search"
                placeholder="Search by name, email, phone..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                select
                label="Status"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="new">New</MenuItem>
                <MenuItem value="contacted">Contacted</MenuItem>
                <MenuItem value="qualified">Qualified</MenuItem>
                <MenuItem value="proposal-sent">Proposal Sent</MenuItem>
                <MenuItem value="negotiation">Negotiation</MenuItem>
                <MenuItem value="won">Won</MenuItem>
                <MenuItem value="lost">Lost</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                select
                label="Source"
                value={filters.source}
                onChange={(e) => handleFilterChange('source', e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="website">Website</MenuItem>
                <MenuItem value="referral">Referral</MenuItem>
                <MenuItem value="advertisement">Advertisement</MenuItem>
                <MenuItem value="social-media">Social Media</MenuItem>
                <MenuItem value="direct">Direct</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Lead Code</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Project Type</TableCell>
              <TableCell>Budget</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Score</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leads.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No leads found
                </TableCell>
              </TableRow>
            ) : (
              leads.map((lead) => (
                <TableRow key={lead._id} hover>
                  <TableCell>{lead.leadCode}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {lead.name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {lead.companyName}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{lead.email}</Typography>
                    <Typography variant="caption">{lead.phone}</Typography>
                  </TableCell>
                  <TableCell>{lead.projectType}</TableCell>
                  <TableCell>₹{lead.estimatedBudget?.toLocaleString()}</TableCell>
                  <TableCell>
                    <Chip label={lead.status} color={getStatusColor(lead.status)} size="small" />
                  </TableCell>
                  <TableCell>
                    <Chip label={lead.priority} color={getPriorityColor(lead.priority)} size="small" />
                  </TableCell>
                  <TableCell>
                    <Chip label={lead.leadScore} color="default" size="small" />
                  </TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={() => navigate(`/leads/${lead._id}`)}>
                      <ViewIcon />
                    </IconButton>
                    <IconButton size="small" onClick={() => navigate(`/leads/${lead._id}/edit`)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton size="small" onClick={() => navigate(`/leads/${lead._id}/convert`)}>
                      <ConvertIcon />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(lead._id)}>
                      <DeleteIcon />
                    </IconButton>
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
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
};

export default LeadListPage;
