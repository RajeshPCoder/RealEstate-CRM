// client/src/pages/projects/ProjectDetailPage.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box, Button, Card, CardContent, Typography, Grid, Chip, Divider,
  TextField, CircularProgress, Dialog, DialogTitle, DialogContent,
  DialogActions, MenuItem, LinearProgress, IconButton, Tooltip,
  List, ListItem, ListItemText, Table, TableHead, TableRow,
  TableCell, TableBody, TableContainer, Paper
} from '@mui/material';
import {
  Edit as EditIcon, ArrowBack as BackIcon, Add as AddIcon,
  Delete as DeleteIcon, Folder as DocumentIcon, People as TeamIcon,
  Note as NoteIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import {
  getProject, addMilestone, updateMilestone, deleteMilestone,
  addProjectNote, clearError, clearSuccess, clearCurrentProject
} from '../../store/slices/projectSlice';

const STATUS_COLORS = {
  'planning': 'default', 'design-review': 'info', 'approval-pending': 'warning',
  'approved': 'success', 'in-progress': 'primary', 'on-hold': 'warning',
  'completed': 'success', 'cancelled': 'error',
};

const MILESTONE_STATUS_COLORS = {
  'not-started': 'default', 'in-progress': 'primary',
  'completed': 'success',  'delayed': 'error', 'on-hold': 'warning',
};

const PHASES = [
  'pre-construction','foundation','superstructure','roofing',
  'mep','plastering','flooring','finishing','handover'
];

const formatCurrency = (v) => {
  if (!v) return '—';
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(2)} Cr`;
  if (v >= 100000)   return `₹${(v / 100000).toFixed(2)} L`;
  return `₹${v.toLocaleString('en-IN')}`;
};

const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN') : '—';

const EMPTY_MILESTONE = { name: '', phase: 'foundation', description: '', progress: 0, status: 'not-started',
  plannedStartDate: '', plannedEndDate: '' };

const ProjectDetailPage = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { id }    = useParams();
  const { currentProject, isLoading, error, success } = useSelector((state) => state.projects);

  const [milestoneDialog, setMilestoneDialog] = useState(false);
  const [editMilestone, setEditMilestone]     = useState(null); // {id, data} or null
  const [milestoneForm, setMilestoneForm]     = useState(EMPTY_MILESTONE);
  const [noteContent, setNoteContent]         = useState('');
  const [addingNote, setAddingNote]           = useState(false);

  useEffect(() => {
    dispatch(getProject(id));
    return () => dispatch(clearCurrentProject());
  }, [dispatch, id]);

  useEffect(() => {
    if (error)   { toast.error(error);   dispatch(clearError());   }
    if (success) { toast.success('Saved'); dispatch(clearSuccess()); }
  }, [error, success, dispatch]);

  // ---------- Milestone helpers ----------
  const openAddMilestone = () => {
    setEditMilestone(null);
    setMilestoneForm(EMPTY_MILESTONE);
    setMilestoneDialog(true);
  };
  const openEditMilestone = (milestone) => {
    setEditMilestone(milestone._id);
    setMilestoneForm({
      name:             milestone.name || '',
      phase:            milestone.phase || 'foundation',
      description:      milestone.description || '',
      progress:         milestone.progress || 0,
      status:           milestone.status || 'not-started',
      plannedStartDate: milestone.plannedStartDate ? milestone.plannedStartDate.split('T')[0] : '',
      plannedEndDate:   milestone.plannedEndDate   ? milestone.plannedEndDate.split('T')[0]   : '',
    });
    setMilestoneDialog(true);
  };
  const saveMilestone = () => {
    if (!milestoneForm.name.trim()) { toast.error('Milestone name is required'); return; }
    const data = { ...milestoneForm };
    if (editMilestone) {
      dispatch(updateMilestone({ id, milestoneId: editMilestone, milestoneData: data }));
    } else {
      dispatch(addMilestone({ id, milestoneData: data }));
    }
    setMilestoneDialog(false);
  };

  // ---------- Note helpers ----------
  const handleAddNote = () => {
    if (!noteContent.trim()) return;
    dispatch(addProjectNote({ id, content: noteContent }));
    setNoteContent('');
    setAddingNote(false);
  };

  if (isLoading && !currentProject) {
    return <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px"><CircularProgress /></Box>;
  }
  if (!currentProject) return null;

  const p = currentProject;
  const progress = p.overallProgress || 0;

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={3}>
        <Box>
          <Button startIcon={<BackIcon />} onClick={() => navigate('/projects')} sx={{ mb: 1 }}>
            Back to Projects
          </Button>
          <Typography variant="h4">{p.name}</Typography>
          <Typography variant="body2" color="text.secondary">{p.projectCode}</Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined" startIcon={<DocumentIcon />}
            onClick={() => navigate(`/documents?project=${p._id}`)}
          >
            Documents
          </Button>
          <Button variant="contained" startIcon={<EditIcon />} onClick={() => navigate(`/projects/${id}/edit`)}>
            Edit
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>

        {/* ── Overview card ── */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Overview</Typography>
                <Chip
                  label={p.status?.replace('-', ' ')}
                  color={STATUS_COLORS[p.status] || 'default'}
                  sx={{ textTransform: 'capitalize' }}
                />
              </Box>
              <Divider sx={{ mb: 2 }} />

              {/* Progress bar */}
              <Box mb={3}>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2" color="text.secondary">Overall Progress</Typography>
                  <Typography variant="body2" fontWeight="bold">{progress}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={progress} sx={{ height: 10, borderRadius: 5 }} />
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Type</Typography>
                  <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>{p.type}</Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Quality</Typography>
                  <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                    {p.specifications?.qualityLevel || '—'}
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Built-up Area</Typography>
                  <Typography variant="body2">
                    {p.specifications?.builtUpArea ? `${p.specifications.builtUpArea.toLocaleString()} sq ft` : '—'}
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="caption" color="text.secondary">Floors</Typography>
                  <Typography variant="body2">{p.specifications?.floors ?? '—'}</Typography>
                </Grid>
                {p.description && (
                  <Grid item xs={12}>
                    <Typography variant="caption" color="text.secondary">Description</Typography>
                    <Typography variant="body2">{p.description}</Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* ── Side info ── */}
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" mb={1}>Client</Typography>
              <Divider sx={{ mb: 1.5 }} />
              <Typography variant="body2" fontWeight="medium">{p.client?.name || '—'}</Typography>
              <Typography variant="caption" color="text.secondary">{p.client?.clientCode}</Typography>
            </CardContent>
          </Card>

          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" mb={1}>Budget</Typography>
              <Divider sx={{ mb: 1.5 }} />
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Estimated</Typography>
                  <Typography variant="body2">{formatCurrency(p.budget?.estimatedCost)}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Approved</Typography>
                  <Typography variant="body2" fontWeight="bold">{formatCurrency(p.budget?.approvedBudget)}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">Contingency</Typography>
                  <Typography variant="body2">{p.budget?.contingency ?? 10}%</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" mb={1}>Timeline</Typography>
              <Divider sx={{ mb: 1.5 }} />
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Start</Typography>
                  <Typography variant="body2">{formatDate(p.timeline?.estimatedStartDate)}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">End</Typography>
                  <Typography variant="body2">{formatDate(p.timeline?.estimatedEndDate)}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* ── Location ── */}
        {(p.location?.city || p.location?.address) && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" mb={1}>Location</Typography>
                <Divider sx={{ mb: 1.5 }} />
                <Typography variant="body2">{p.location?.address}</Typography>
                <Typography variant="body2">
                  {[p.location?.city, p.location?.state, p.location?.pincode].filter(Boolean).join(', ')}
                </Typography>
                {p.location?.plotNumber && (
                  <Typography variant="caption" color="text.secondary">
                    Plot: {p.location.plotNumber}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* ── Team ── */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="h6">Team</Typography>
                <Tooltip title="Manage team in Edit">
                  <TeamIcon color="action" />
                </Tooltip>
              </Box>
              <Divider sx={{ mb: 1.5 }} />
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Project Manager</Typography>
                  <Typography variant="body2">{p.projectManager?.name || '—'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Site Coordinator</Typography>
                  <Typography variant="body2">{p.siteCoordinator?.name || '—'}</Typography>
                </Grid>
              </Grid>
              {p.teamMembers?.length > 0 && (
                <Box mt={1}>
                  <Typography variant="caption" color="text.secondary">Additional Team</Typography>
                  {p.teamMembers.map((m, i) => (
                    <Typography key={i} variant="body2">
                      {m.user?.name} {m.role ? `— ${m.role}` : ''}
                    </Typography>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* ── Milestones ── */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="h6">Milestones</Typography>
                <Button size="small" startIcon={<AddIcon />} onClick={openAddMilestone}>
                  Add Milestone
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />

              {p.milestones?.length === 0 ? (
                <Typography color="text.secondary" variant="body2">No milestones yet. Add one to track progress.</Typography>
              ) : (
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#fafafa' }}>
                        <TableCell><strong>Milestone</strong></TableCell>
                        <TableCell><strong>Phase</strong></TableCell>
                        <TableCell><strong>Status</strong></TableCell>
                        <TableCell><strong>Progress</strong></TableCell>
                        <TableCell><strong>Planned End</strong></TableCell>
                        <TableCell align="center"><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {p.milestones?.map((m) => (
                        <TableRow key={m._id} hover>
                          <TableCell>
                            <Typography variant="body2" fontWeight="medium">{m.name}</Typography>
                            {m.description && (
                              <Typography variant="caption" color="text.secondary">{m.description}</Typography>
                            )}
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                              {m.phase?.replace('-', ' ')}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={m.status?.replace('-', ' ')}
                              color={MILESTONE_STATUS_COLORS[m.status] || 'default'}
                              size="small"
                              sx={{ textTransform: 'capitalize' }}
                            />
                          </TableCell>
                          <TableCell sx={{ minWidth: 100 }}>
                            <Box>
                              <LinearProgress
                                variant="determinate" value={m.progress || 0}
                                sx={{ height: 5, borderRadius: 3, mb: 0.3 }}
                              />
                              <Typography variant="caption">{m.progress || 0}%</Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">{formatDate(m.plannedEndDate)}</Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Tooltip title="Edit">
                              <IconButton size="small" onClick={() => openEditMilestone(m)}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton size="small" color="error"
                                onClick={() => {
                                  if (window.confirm('Delete this milestone?'))
                                    dispatch(deleteMilestone({ id, milestoneId: m._id }));
                                }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* ── Notes ── */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="h6">Notes</Typography>
                {!addingNote && (
                  <Button size="small" startIcon={<NoteIcon />} onClick={() => setAddingNote(true)}>
                    Add Note
                  </Button>
                )}
              </Box>
              <Divider sx={{ mb: 2 }} />

              {addingNote && (
                <Box mb={2}>
                  <TextField
                    fullWidth multiline rows={3} size="small"
                    placeholder="Write a note…"
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                  />
                  <Box display="flex" gap={1} mt={1}>
                    <Button size="small" variant="contained" onClick={handleAddNote}>Save</Button>
                    <Button size="small" onClick={() => { setAddingNote(false); setNoteContent(''); }}>Cancel</Button>
                  </Box>
                </Box>
              )}

              {p.notes?.length === 0 ? (
                <Typography color="text.secondary" variant="body2">No notes yet.</Typography>
              ) : (
                <List dense>
                  {[...p.notes].reverse().map((note, i) => (
                    <React.Fragment key={i}>
                      <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                        <ListItemText
                          primary={note.content}
                          secondary={`${note.createdBy?.name || 'Unknown'} · ${formatDate(note.createdAt)}`}
                        />
                      </ListItem>
                      {i < p.notes.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ── Milestone Dialog ── */}
      <Dialog open={milestoneDialog} onClose={() => setMilestoneDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editMilestone ? 'Edit Milestone' : 'Add Milestone'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField fullWidth size="small" label="Milestone Name *"
                value={milestoneForm.name}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth select size="small" label="Phase *"
                value={milestoneForm.phase}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, phase: e.target.value })}
              >
                {PHASES.map(ph => (
                  <MenuItem key={ph} value={ph} sx={{ textTransform: 'capitalize' }}>
                    {ph.replace('-',' ')}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth select size="small" label="Status"
                value={milestoneForm.status}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, status: e.target.value })}
              >
                {['not-started','in-progress','completed','delayed','on-hold'].map(s => (
                  <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>{s.replace('-',' ')}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth size="small" label="Description" multiline rows={2}
                value={milestoneForm.description}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth size="small" label="Progress (%)" type="number"
                inputProps={{ min: 0, max: 100 }}
                value={milestoneForm.progress}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, progress: parseInt(e.target.value) || 0 })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth size="small" label="Planned Start" type="date"
                InputLabelProps={{ shrink: true }}
                value={milestoneForm.plannedStartDate}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, plannedStartDate: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth size="small" label="Planned End" type="date"
                InputLabelProps={{ shrink: true }}
                value={milestoneForm.plannedEndDate}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, plannedEndDate: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setMilestoneDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveMilestone}>
            {editMilestone ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProjectDetailPage;
