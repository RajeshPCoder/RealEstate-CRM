// client/src/pages/dashboard/DashboardPage.jsx

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Button,
  Stack,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import {
  People as LeadsIcon,
  Business as ClientsIcon,
  AccountTree as ProjectsIcon,
  FolderOpen as DocumentsIcon,
  VerifiedUser as ComplianceIcon
} from '@mui/icons-material';

const DashboardPage = () => {
  console.log('DashboardPage rendering');
  const { user } = useSelector((state) => state.auth);
  console.log('User:', user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4">
          Dashboard
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" onClick={() => navigate('/register')}>
            Register Page
          </Button>
          <Button variant="contained" color="error" onClick={handleLogout}>
            Logout
          </Button>
        </Stack>
      </Box>
      
      <Grid container spacing={3}>
        {/* Welcome Card */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Welcome, {user?.name}!
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Role: {user?.role}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Email: {user?.email}
            </Typography>
          </Paper>
        </Grid>

        {/* Quick Access Cards */}
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom>
            Quick Access
          </Typography>
        </Grid>

        {/* Leads Module */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <LeadsIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Typography variant="h6">Lead Management</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Manage and track potential clients, follow-ups, and conversions.
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => navigate('/leads')}>
                View Leads
              </Button>
              <Button size="small" onClick={() => navigate('/leads/new')}>
                Add New
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Clients Module */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <ClientsIcon sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Typography variant="h6">Client Management</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                View and manage your client database and contacts.
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => navigate('/clients')}>
                View Clients
              </Button>
              <Button size="small" onClick={() => navigate('/clients/new')}>
                Add New
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Reports Module (Coming Soon) */}
        {/* Projects Module */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <ProjectsIcon sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                <Typography variant="h6">Project Management</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Track active projects, milestones, budgets and team assignments.
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => navigate('/projects')}>
                View Projects
              </Button>
              <Button size="small" onClick={() => navigate('/projects/new')}>
                Add New
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Documents Module */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <DocumentsIcon sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
                <Typography variant="h6">Documents</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Manage project documents, approvals, contracts and legal files.
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => navigate('/documents')}>
                View Documents
              </Button>
              <Button size="small" onClick={() => navigate('/documents/new')}>
                Add New
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Compliance Module */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <ComplianceIcon sx={{ fontSize: 40, color: 'error.main', mr: 2 }} />
                <Typography variant="h6">Compliance</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Monitor approval-pending projects, expiring legal documents, and renewal risk.
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => navigate('/compliance')}>
                Open Dashboard
              </Button>
              <Button size="small" onClick={() => navigate('/documents/new')}>
                Add Approval Doc
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Stats Section */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Quick Stats
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Dashboard statistics will be available soon...
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Activity feed coming soon...
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
