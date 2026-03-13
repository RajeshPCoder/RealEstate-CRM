// client/src/pages/leads/ConvertToClientPage.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  Grid,
  CircularProgress,
  Divider
} from '@mui/material';
import { Save as SaveIcon, Cancel as CancelIcon } from '@mui/icons-material';
import { toast } from 'react-toastify';
import { getLead, convertToClient, clearError, clearSuccess, clearCurrentLead } from '../../store/slices/leadSlice';

const ConvertToClientPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { currentLead, isLoading, error, success } = useSelector((state) => state.leads);

  const [clientData, setClientData] = useState({
    gstNumber: '',
    panNumber: '',
    billingAddress: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    contacts: []
  });

  useEffect(() => {
    dispatch(getLead(id));
    return () => {
      dispatch(clearCurrentLead());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (currentLead) {
      // Pre-fill contact from lead
      setClientData((prev) => ({
        ...prev,
        contacts: [{
          name: currentLead.name,
          designation: currentLead.designation || '',
          email: currentLead.email,
          phone: currentLead.phone,
          isPrimary: true
        }]
      }));
    }
  }, [currentLead]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (success) {
      toast.success('Lead converted to client successfully');
      dispatch(clearSuccess());
      navigate('/clients');
    }
  }, [error, success, dispatch, navigate]);

  const handleChange = (field, value) => {
    setClientData({
      ...clientData,
      [field]: value
    });
  };

  const handleAddressChange = (field, value) => {
    setClientData({
      ...clientData,
      billingAddress: {
        ...clientData.billingAddress,
        [field]: value
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(convertToClient({ id, clientData }));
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
      <Typography variant="h4" mb={3}>
        Convert Lead to Client
      </Typography>

      <Grid container spacing={3}>
        {/* Lead Summary */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Lead Summary
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Lead Code</Typography>
                <Typography variant="body2">{currentLead.leadCode}</Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Name</Typography>
                <Typography variant="body2">{currentLead.name}</Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Email</Typography>
                <Typography variant="body2">{currentLead.email}</Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Phone</Typography>
                <Typography variant="body2">{currentLead.phone}</Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Project Type</Typography>
                <Typography variant="body2">{currentLead.projectType}</Typography>
              </Box>

              <Box mb={2}>
                <Typography variant="caption" color="textSecondary">Estimated Budget</Typography>
                <Typography variant="body2">₹{currentLead.estimatedBudget?.toLocaleString()}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Client Details Form */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <Typography variant="h6" gutterBottom>
                  Additional Client Information
                </Typography>
                <Divider sx={{ mb: 3 }} />

                <Grid container spacing={3}>
                  {/* Business Details */}
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" gutterBottom>
                      Business Details
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="GST Number"
                      value={clientData.gstNumber}
                      onChange={(e) => handleChange('gstNumber', e.target.value)}
                      placeholder="22AAAAA0000A1Z5"
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="PAN Number"
                      value={clientData.panNumber}
                      onChange={(e) => handleChange('panNumber', e.target.value)}
                      placeholder="AAAAA0000A"
                    />
                  </Grid>

                  {/* Billing Address */}
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                      Billing Address
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      required
                      label="Street Address"
                      value={clientData.billingAddress.street}
                      onChange={(e) => handleAddressChange('street', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      required
                      label="City"
                      value={clientData.billingAddress.city}
                      onChange={(e) => handleAddressChange('city', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      required
                      label="State"
                      value={clientData.billingAddress.state}
                      onChange={(e) => handleAddressChange('state', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      required
                      label="Pincode"
                      value={clientData.billingAddress.pincode}
                      onChange={(e) => handleAddressChange('pincode', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      required
                      label="Country"
                      value={clientData.billingAddress.country}
                      onChange={(e) => handleAddressChange('country', e.target.value)}
                    />
                  </Grid>

                  {/* Action Buttons */}
                  <Grid item xs={12}>
                    <Box display="flex" gap={2} justifyContent="flex-end" mt={2}>
                      <Button
                        variant="outlined"
                        startIcon={<CancelIcon />}
                        onClick={() => navigate(`/leads/${id}`)}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="contained"
                        startIcon={<SaveIcon />}
                        disabled={isLoading}
                      >
                        {isLoading ? 'Converting...' : 'Convert to Client'}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ConvertToClientPage;
