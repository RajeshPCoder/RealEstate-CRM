// client/src/pages/leads/LeadDetailPage.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Divider,
  TextField,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem
} from '@mui/material';
import {
  Edit as EditIcon,
  ArrowBack as BackIcon,
  TrendingUp as ConvertIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { getLead, addInteraction, clearError, clearSuccess, clearCurrentLead } from '../../store/slices/leadSlice';

const LeadDetailPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { currentLead, isLoading, error, success } = useSelector((state) => state.leads);

  const [interactionDialog, setInteractionDialog] = useState(false);
  const [interactionData, setInteractionData] = useState({
    type: 'call',
    notes: '',
    outcome: ''
  });

  useEffect(() => {
    dispatch(getLead(id));
    return () => {
      dispatch(clearCurrentLead());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (success) {
      toast.success('Interaction added successfully');
      dispatch(clearSuccess());
      setInteractionDialog(false);
      setInteractionData({ type: 'call', notes: '', outcome: '' });
    }
  }, [error, success, dispatch]);

  const handleAddInteraction = () => {
    dispatch(addInteraction({ id, interactionData }));
  };

  if (isLoading && !currentLead) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (!currentLead) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Lead not found</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <Button startIcon={<BackIcon />} onClick={() => navigate('/leads')}>
            Back
          </Button>
          <Typography variant="h4">{currentLead.name}</Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/leads/${id}/edit`)}
          >
            Edit
          </Button>
          <Button
            variant="contained"
            startIcon={<ConvertIcon />}
            onClick={() => navigate(`/leads/${id}/convert`)}
          >
            Convert to Client
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Lead Information */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Lead Information
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Lead Code</Typography>
                  <Typography variant="body1">{currentLead.leadCode}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Status</Typography>
                  <Box mt={0.5}>
                    <Chip label={currentLead.status} color="primary" size="small" />
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Email</Typography>
                  <Typography variant="body1">{currentLead.email}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Phone</Typography>
                  <Typography variant="body1">{currentLead.phone}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Company</Typography>
                  <Typography variant="body1">{currentLead.companyName || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Designation</Typography>
                  <Typography variant="body1">{currentLead.designation || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Source</Typography>
                  <Typography variant="body1">{currentLead.source}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Priority</Typography>
                  <Box mt={0.5}>
                    <Chip label={currentLead.priority} size="small" />
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="textSecondary">Project Type</Typography>
                  <Typography variant="body1">{currentLead.projectType}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Location</Typography>
                  <Typography variant="body1">{currentLead.projectLocation || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Budget</Typography>
                  <Typography variant="body1">₹{currentLead.estimatedBudget?.toLocaleString()}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Timeline</Typography>
                  <Typography variant="body1">{currentLead.timeline || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Lead Score</Typography>
                  <Typography variant="body1">{currentLead.leadScore}</Typography>
                </Grid>
                {currentLead.notes && (
                  <Grid item xs={12}>
                    <Typography variant="caption" color="textSecondary">Notes</Typography>
                    <Typography variant="body1">{currentLead.notes}</Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>

          {/* Interactions */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Interaction History</Typography>
                <Button
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={() => setInteractionDialog(true)}
                >
                  Add Interaction
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />

              {currentLead.interactions && currentLead.interactions.length > 0 ? (
                <List>
                  {currentLead.interactions.map((interaction, index) => (
                    <ListItem key={index} divider>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Chip label={interaction.type} size="small" />
                            <Typography variant="body2">
                              {new Date(interaction.date).toLocaleDateString()}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Box mt={1}>
                            <Typography variant="body2">{interaction.notes}</Typography>
                            {interaction.outcome && (
                              <Typography variant="caption" color="textSecondary">
                                Outcome: {interaction.outcome}
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography color="textSecondary">No interactions recorded</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Stats
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Created Date</Typography>
                <Typography variant="body2">
                  {new Date(currentLead.createdAt).toLocaleDateString()}
                </Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Last Contacted</Typography>
                <Typography variant="body2">
                  {currentLead.lastContactedDate
                    ? new Date(currentLead.lastContactedDate).toLocaleDateString()
                    : 'Never'}
                </Typography>
              </Box>

              {currentLead.nextFollowUpDate && (
                <Box mb={2}>
                  <Typography variant="caption" color="textSecondary">Next Follow-up</Typography>
                  <Typography variant="body2">
                    {new Date(currentLead.nextFollowUpDate).toLocaleDateString()}
                  </Typography>
                </Box>
              )}

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Total Interactions</Typography>
                <Typography variant="body2">{currentLead.interactions?.length || 0}</Typography>
              </Box>

              {currentLead.assignedTo && (
                <Box mb={2}>
                  <Typography variant="caption" color="textSecondary">Assigned To</Typography>
                  <Typography variant="body2">{currentLead.assignedTo.name}</Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Interaction Dialog */}
      <Dialog open={interactionDialog} onClose={() => setInteractionDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Interaction</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                label="Type"
                value={interactionData.type}
                onChange={(e) => setInteractionData({ ...interactionData, type: e.target.value })}
              >
                <MenuItem value="call">Call</MenuItem>
                <MenuItem value="email">Email</MenuItem>
                <MenuItem value="meeting">Meeting</MenuItem>
                <MenuItem value="site-visit">Site Visit</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Notes"
                value={interactionData.notes}
                onChange={(e) => setInteractionData({ ...interactionData, notes: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Outcome"
                value={interactionData.outcome}
                onChange={(e) => setInteractionData({ ...interactionData, outcome: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInteractionDialog(false)}>Cancel</Button>
          <Button onClick={handleAddInteraction} variant="contained" disabled={isLoading}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LeadDetailPage;
