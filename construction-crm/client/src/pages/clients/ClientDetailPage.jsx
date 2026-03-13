// client/src/pages/clients/ClientDetailPage.jsx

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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import {
  Edit as EditIcon,
  ArrowBack as BackIcon,
  Add as AddIcon,
  CheckCircle as PrimaryIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { getClient, addClientNote, clearError, clearSuccess, clearCurrentClient } from '../../store/slices/clientSlice';

const ClientDetailPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { currentClient, isLoading, error, success } = useSelector((state) => state.clients);

  const [noteDialog, setNoteDialog] = useState(false);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    dispatch(getClient(id));
    return () => {
      dispatch(clearCurrentClient());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (success) {
      toast.success('Note added successfully');
      dispatch(clearSuccess());
      setNoteDialog(false);
      setNoteText('');
    }
  }, [error, success, dispatch]);

  const handleAddNote = () => {
    if (noteText.trim()) {
      dispatch(addClientNote({ id, note: noteText }));
    }
  };

  if (isLoading && !currentClient) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (!currentClient) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Client not found</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <Button startIcon={<BackIcon />} onClick={() => navigate('/clients')}>
            Back
          </Button>
          <Typography variant="h4">{currentClient.companyName || currentClient.name}</Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/clients/${id}/edit`)}
          >
            Edit
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Client Information */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Client Information
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Client Code</Typography>
                  <Typography variant="body1">{currentClient.clientCode}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Status</Typography>
                  <Box mt={0.5}>
                    <Chip label={currentClient.status} color="primary" size="small" />
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Name</Typography>
                  <Typography variant="body1">{currentClient.name}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Company Name</Typography>
                  <Typography variant="body1">{currentClient.companyName || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Email</Typography>
                  <Typography variant="body1">{currentClient.email}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Phone</Typography>
                  <Typography variant="body1">{currentClient.phone}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Category</Typography>
                  <Typography variant="body1">{currentClient.category}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary">Total Revenue</Typography>
                  <Typography variant="body1">₹{currentClient.totalRevenue?.toLocaleString() || 0}</Typography>
                </Grid>
                {currentClient.gstNumber && (
                  <Grid item xs={6}>
                    <Typography variant="caption" color="textSecondary">GST Number</Typography>
                    <Typography variant="body1">{currentClient.gstNumber}</Typography>
                  </Grid>
                )}
                {currentClient.panNumber && (
                  <Grid item xs={6}>
                    <Typography variant="caption" color="textSecondary">PAN Number</Typography>
                    <Typography variant="body1">{currentClient.panNumber}</Typography>
                  </Grid>
                )}
                {currentClient.convertedFrom && (
                  <Grid item xs={12}>
                    <Typography variant="caption" color="textSecondary">Converted From Lead</Typography>
                    <Typography variant="body1">{currentClient.convertedFrom.leadCode}</Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>

          {/* Billing Address */}
          {currentClient.billingAddress && (
            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Billing Address
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Typography variant="body1">
                  {currentClient.billingAddress.street}<br />
                  {currentClient.billingAddress.city}, {currentClient.billingAddress.state}<br />
                  {currentClient.billingAddress.pincode}<br />
                  {currentClient.billingAddress.country}
                </Typography>
              </CardContent>
            </Card>
          )}

          {/* Contacts */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Contacts
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {currentClient.contacts && currentClient.contacts.length > 0 ? (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Designation</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Phone</TableCell>
                        <TableCell>Primary</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {currentClient.contacts.map((contact, index) => (
                        <TableRow key={index}>
                          <TableCell>{contact.name}</TableCell>
                          <TableCell>{contact.designation || 'N/A'}</TableCell>
                          <TableCell>{contact.email}</TableCell>
                          <TableCell>{contact.phone}</TableCell>
                          <TableCell>
                            {contact.isPrimary && <PrimaryIcon color="primary" fontSize="small" />}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography color="textSecondary">No contacts available</Typography>
              )}
            </CardContent>
          </Card>

          {/* Notes */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Notes</Typography>
                <Button
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={() => setNoteDialog(true)}
                >
                  Add Note
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />

              {currentClient.notes && currentClient.notes.length > 0 ? (
                <List>
                  {currentClient.notes.map((note, index) => (
                    <ListItem key={index} divider>
                      <ListItemText
                        primary={note.note}
                        secondary={
                          <>
                            {note.createdBy?.name} - {new Date(note.createdAt).toLocaleDateString()}
                          </>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography color="textSecondary">No notes added</Typography>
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
                  {new Date(currentClient.createdAt).toLocaleDateString()}
                </Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Last Updated</Typography>
                <Typography variant="body2">
                  {new Date(currentClient.updatedAt).toLocaleDateString()}
                </Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Total Contacts</Typography>
                <Typography variant="body2">{currentClient.contacts?.length || 0}</Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Total Notes</Typography>
                <Typography variant="body2">{currentClient.notes?.length || 0}</Typography>
              </Box>

              {currentClient.assignedTo && (
                <Box mb={2}>
                  <Typography variant="caption" color="textSecondary">Assigned To</Typography>
                  <Typography variant="body2">{currentClient.assignedTo.name}</Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Note Dialog */}
      <Dialog open={noteDialog} onClose={() => setNoteDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Note</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Note"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNoteDialog(false)}>Cancel</Button>
          <Button onClick={handleAddNote} variant="contained" disabled={isLoading || !noteText.trim()}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ClientDetailPage;
