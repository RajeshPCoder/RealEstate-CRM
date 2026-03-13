// client/src/pages/projects/ProjectFormPage.jsx
// Multi-step wizard: Step 1 Basic → Step 2 Location → Step 3 Specs → Step 4 Budget & Timeline

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box, Button, Card, CardContent, Typography, TextField, MenuItem,
  Grid, CircularProgress, Step, Stepper, StepLabel, Divider
} from '@mui/material';
import {
  ArrowForward as NextIcon, ArrowBack as BackIcon,
  Save as SaveIcon, Cancel as CancelIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import {
  createProject, updateProject, getProject,
  clearError, clearSuccess, clearCurrentProject
} from '../../store/slices/projectSlice';
import clientService from '../../services/clientService';

const STEPS = ['Basic Details', 'Location', 'Specifications', 'Budget & Timeline'];

const EMPTY_FORM = {
  // Step 1
  name: '', type: 'residential', status: 'planning', description: '', client: '', lead: '',
  // Step 2
  'location.address': '', 'location.city': '', 'location.state': '',
  'location.pincode': '', 'location.plotNumber': '', 'location.surveyNumber': '',
  // Step 3
  'specifications.builtUpArea': '', 'specifications.plotArea': '',
  'specifications.floors': '', 'specifications.parkingSlots': '',
  'specifications.qualityLevel': 'standard',
  // Step 4
  'budget.estimatedCost': '', 'budget.approvedBudget': '', 'budget.contingency': '10',
  'timeline.estimatedStartDate': '', 'timeline.estimatedEndDate': '',
};

// Build nested object from flat dot-notation keys
const buildPayload = (flat) => {
  const result = {};
  Object.entries(flat).forEach(([key, value]) => {
    if (!key.includes('.')) {
      if (value !== '') result[key] = value;
      return;
    }
    const [parent, child] = key.split('.');
    if (value !== '') {
      if (!result[parent]) result[parent] = {};
      result[parent][child] = value;
    }
  });
  return result;
};

const ProjectFormPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const { currentProject, isLoading, error, success } = useSelector((state) => state.projects);

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData]     = useState(EMPTY_FORM);
  const [clients, setClients]       = useState([]);

  // Load clients for dropdown
  useEffect(() => {
    clientService.getClients({ limit: 100 }).then((res) => setClients(res.data || [])).catch(() => {});
  }, []);

  // Edit mode: load existing project
  useEffect(() => {
    if (isEditMode) dispatch(getProject(id));
    return () => dispatch(clearCurrentProject());
  }, [dispatch, id, isEditMode]);

  // Pre-fill form when project is loaded
  useEffect(() => {
    if (currentProject && isEditMode) {
      const p = currentProject;
      setFormData({
        name:                          p.name || '',
        type:                          p.type || 'residential',
        status:                        p.status || 'planning',
        description:                   p.description || '',
        client:                        p.client?._id || p.client || '',
        lead:                          p.lead?._id || p.lead || '',
        'location.address':            p.location?.address || '',
        'location.city':               p.location?.city || '',
        'location.state':              p.location?.state || '',
        'location.pincode':            p.location?.pincode || '',
        'location.plotNumber':         p.location?.plotNumber || '',
        'location.surveyNumber':       p.location?.surveyNumber || '',
        'specifications.builtUpArea':  p.specifications?.builtUpArea || '',
        'specifications.plotArea':     p.specifications?.plotArea || '',
        'specifications.floors':       p.specifications?.floors !== undefined ? String(p.specifications.floors) : '',
        'specifications.parkingSlots': p.specifications?.parkingSlots || '',
        'specifications.qualityLevel': p.specifications?.qualityLevel || 'standard',
        'budget.estimatedCost':        p.budget?.estimatedCost || '',
        'budget.approvedBudget':       p.budget?.approvedBudget || '',
        'budget.contingency':          p.budget?.contingency !== undefined ? String(p.budget.contingency) : '10',
        'timeline.estimatedStartDate': p.timeline?.estimatedStartDate ? p.timeline.estimatedStartDate.split('T')[0] : '',
        'timeline.estimatedEndDate':   p.timeline?.estimatedEndDate   ? p.timeline.estimatedEndDate.split('T')[0]   : '',
      });
    }
  }, [currentProject, isEditMode]);

  useEffect(() => {
    if (error)   { toast.error(error); dispatch(clearError()); }
    if (success) {
      toast.success(isEditMode ? 'Project updated' : 'Project created');
      dispatch(clearSuccess());
      navigate('/projects');
    }
  }, [error, success, dispatch, navigate, isEditMode]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleNext = () => {
    if (activeStep === 0 && !formData.name.trim()) { toast.error('Project name is required'); return; }
    if (activeStep === 0 && !formData.client)      { toast.error('Client is required'); return; }
    setActiveStep((s) => s + 1);
  };

  const handleBack = () => setActiveStep((s) => s - 1);

  const handleSubmit = () => {
    const payload = buildPayload(formData);
    if (isEditMode) {
      dispatch(updateProject({ id, projectData: payload }));
    } else {
      dispatch(createProject(payload));
    }
  };

  const field = (name, label, props = {}) => (
    <TextField
      fullWidth size="small" label={label} name={name}
      value={formData[name]} onChange={handleChange}
      {...props}
    />
  );

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              {field('name', 'Project Name *', { required: true })}
            </Grid>
            <Grid item xs={12} md={6}>
              {field('type', 'Project Type *', {
                select: true,
                children: [
                  'residential','commercial','industrial','infrastructure','interior','renovation','other'
                ].map(v => <MenuItem key={v} value={v} sx={{ textTransform: 'capitalize' }}>{v}</MenuItem>)
              })}
            </Grid>
            <Grid item xs={12} md={6}>
              {field('status', 'Status', {
                select: true,
                children: [
                  { v: 'planning', l: 'Planning' }, { v: 'design-review', l: 'Design Review' },
                  { v: 'approval-pending', l: 'Approval Pending' }, { v: 'approved', l: 'Approved' },
                  { v: 'in-progress', l: 'In Progress' }, { v: 'on-hold', l: 'On Hold' },
                  { v: 'completed', l: 'Completed' }, { v: 'cancelled', l: 'Cancelled' },
                ].map(({ v, l }) => <MenuItem key={v} value={v}>{l}</MenuItem>)
              })}
            </Grid>
            <Grid item xs={12} md={6}>
              {field('client', 'Client *', {
                select: true,
                children: [
                  <MenuItem key="" value="">Select client</MenuItem>,
                  ...clients.map(c => (
                    <MenuItem key={c._id} value={c._id}>{c.name} ({c.clientCode})</MenuItem>
                  ))
                ]
              })}
            </Grid>
            <Grid item xs={12}>
              {field('description', 'Description', { multiline: true, rows: 3 })}
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              {field('location.address', 'Site Address', { multiline: true, rows: 2 })}
            </Grid>
            <Grid item xs={12} md={6}>
              {field('location.city', 'City')}
            </Grid>
            <Grid item xs={12} md={6}>
              {field('location.state', 'State')}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('location.pincode', 'Pincode', { inputProps: { maxLength: 6 } })}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('location.plotNumber', 'Plot / Survey Number')}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('location.surveyNumber', 'Survey / Khasra Number')}
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              {field('specifications.builtUpArea', 'Built-up Area (sq ft)', { type: 'number', inputProps: { min: 0 } })}
            </Grid>
            <Grid item xs={12} md={6}>
              {field('specifications.plotArea', 'Plot Area (sq ft)', { type: 'number', inputProps: { min: 0 } })}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('specifications.floors', 'Number of Floors', { type: 'number', inputProps: { min: 0 } })}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('specifications.parkingSlots', 'Parking Slots', { type: 'number', inputProps: { min: 0 } })}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('specifications.qualityLevel', 'Quality Level', {
                select: true,
                children: ['economy','standard','premium','luxury'].map(v => (
                  <MenuItem key={v} value={v} sx={{ textTransform: 'capitalize' }}>{v}</MenuItem>
                ))
              })}
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>Budget</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              {field('budget.estimatedCost', 'Estimated Cost (₹)', { type: 'number', inputProps: { min: 0 } })}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('budget.approvedBudget', 'Approved Budget (₹)', { type: 'number', inputProps: { min: 0 } })}
            </Grid>
            <Grid item xs={12} md={4}>
              {field('budget.contingency', 'Contingency (%)', { type: 'number', inputProps: { min: 0, max: 50 } })}
            </Grid>
            <Grid item xs={12}>
              <Divider sx={{ my: 1 }} />
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>Timeline</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              {field('timeline.estimatedStartDate', 'Estimated Start Date', {
                type: 'date', InputLabelProps: { shrink: true }
              })}
            </Grid>
            <Grid item xs={12} md={6}>
              {field('timeline.estimatedEndDate', 'Estimated End Date', {
                type: 'date', InputLabelProps: { shrink: true }
              })}
            </Grid>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" mb={3}>
        {isEditMode ? 'Edit Project' : 'New Project'}
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {STEPS.map((label) => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>

      <Card>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" mb={2}>{STEPS[activeStep]}</Typography>
          <Divider sx={{ mb: 3 }} />

          {isLoading && isEditMode && !currentProject ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : (
            renderStep()
          )}

          <Box display="flex" justifyContent="space-between" mt={4}>
            <Button
              startIcon={activeStep === 0 ? <CancelIcon /> : <BackIcon />}
              onClick={activeStep === 0 ? () => navigate('/projects') : handleBack}
            >
              {activeStep === 0 ? 'Cancel' : 'Back'}
            </Button>

            {activeStep < STEPS.length - 1 ? (
              <Button variant="contained" endIcon={<NextIcon />} onClick={handleNext}>
                Next
              </Button>
            ) : (
              <Button
                variant="contained"
                startIcon={isLoading ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isEditMode ? 'Save Changes' : 'Create Project'}
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProjectFormPage;
