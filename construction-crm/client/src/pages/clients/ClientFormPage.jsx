// client/src/pages/clients/ClientFormPage.jsx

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
  MenuItem,
  Grid,
  CircularProgress,
  IconButton,
  Divider
} from '@mui/material';
import { Save as SaveIcon, Cancel as CancelIcon, Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { toast } from 'react-toastify';
import { createClient, updateClient, getClient, clearError, clearSuccess, clearCurrentClient } from '../../store/slices/clientSlice';

const ClientFormPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const { currentClient, isLoading, error, success } = useSelector((state) => state.clients);

  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    category: 'individual',
    email: '',
    phone: '',
    gstNumber: '',
    panNumber: '',
    billingAddress: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    contacts: [
      {
        name: '',
        designation: '',
        email: '',
        phone: '',
        isPrimary: true
      }
    ],
    status: 'active'
  });

  useEffect(() => {
    if (isEditMode) {
      dispatch(getClient(id));
    }
    return () => {
      dispatch(clearCurrentClient());
    };
  }, [dispatch, id, isEditMode]);

  useEffect(() => {
    if (currentClient && isEditMode) {
      setFormData({
        name: currentClient.name || '',
        companyName: currentClient.companyName || '',
        category: currentClient.category || 'individual',
        email: currentClient.email || '',
        phone: currentClient.phone || '',
        gstNumber: currentClient.gstNumber || '',
        panNumber: currentClient.panNumber || '',
        billingAddress: currentClient.billingAddress || {
          street: '',
          city: '',
          state: '',
          pincode: '',
          country: 'India'
        },
        contacts: currentClient.contacts?.length > 0 ? currentClient.contacts : [
          {
            name: '',
            designation: '',
            email: '',
            phone: '',
            isPrimary: true
          }
        ],
        status: currentClient.status || 'active'
      });
    }
  }, [currentClient, isEditMode]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
    if (success) {
      toast.success(isEditMode ? 'Client updated successfully' : 'Client created successfully');
      dispatch(clearSuccess());
      navigate('/clients');
    }
  }, [error, success, dispatch, navigate, isEditMode]);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleAddressChange = (field, value) => {
    setFormData({
      ...formData,
      billingAddress: {
        ...formData.billingAddress,
        [field]: value
      }
    });
  };

  const handleContactChange = (index, field, value) => {
    const newContacts = [...formData.contacts];
    newContacts[index] = { ...newContacts[index], [field]: value };
    
    // If isPrimary is set to true, unset all others
    if (field === 'isPrimary' && value === true) {
      newContacts.forEach((contact, i) => {
        if (i !== index) {
          contact.isPrimary = false;
        }
      });
    }
    
    setFormData({ ...formData, contacts: newContacts });
  };

  const addContact = () => {
    setFormData({
      ...formData,
      contacts: [
        ...formData.contacts,
        {
          name: '',
          designation: '',
          email: '',
          phone: '',
          isPrimary: false
        }
      ]
    });
  };

  const removeContact = (index) => {
    const newContacts = formData.contacts.filter((_, i) => i !== index);
    setFormData({ ...formData, contacts: newContacts });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditMode) {
      dispatch(updateClient({ id, clientData: formData }));
    } else {
      dispatch(createClient(formData));
    }
  };

  if (isLoading && isEditMode && !currentClient) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>
        {isEditMode ? 'Edit Client' : 'Create New Client'}
      </Typography>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Basic Information */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>
                  Basic Information
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  label="Name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Company Name"
                  value={formData.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  select
                  required
                  label="Category"
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                >
                  <MenuItem value="individual">Individual</MenuItem>
                  <MenuItem value="company">Company</MenuItem>
                  <MenuItem value="government">Government</MenuItem>
                  <MenuItem value="partnership">Partnership</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  required
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  required
                  label="Phone"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Status"
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="on-hold">On Hold</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </TextField>
              </Grid>

              {/* Business Details */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  Business Details
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="GST Number"
                  value={formData.gstNumber}
                  onChange={(e) => handleChange('gstNumber', e.target.value)}
                  placeholder="22AAAAA0000A1Z5"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="PAN Number"
                  value={formData.panNumber}
                  onChange={(e) => handleChange('panNumber', e.target.value)}
                  placeholder="AAAAA0000A"
                />
              </Grid>

              {/* Billing Address */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  Billing Address
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Street Address"
                  value={formData.billingAddress.street}
                  onChange={(e) => handleAddressChange('street', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  label="City"
                  value={formData.billingAddress.city}
                  onChange={(e) => handleAddressChange('city', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  label="State"
                  value={formData.billingAddress.state}
                  onChange={(e) => handleAddressChange('state', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  label="Pincode"
                  value={formData.billingAddress.pincode}
                  onChange={(e) => handleAddressChange('pincode', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  label="Country"
                  value={formData.billingAddress.country}
                  onChange={(e) => handleAddressChange('country', e.target.value)}
                />
              </Grid>

              {/* Contacts */}
              <Grid item xs={12}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} mt={2}>
                  <Typography variant="h6">Contacts</Typography>
                  <Button size="small" startIcon={<AddIcon />} onClick={addContact}>
                    Add Contact
                  </Button>
                </Box>
                <Divider />
              </Grid>

              {formData.contacts.map((contact, index) => (
                <React.Fragment key={index}>
                  <Grid item xs={12}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="subtitle2" color="textSecondary">
                        Contact {index + 1}
                      </Typography>
                      {formData.contacts.length > 1 && (
                        <IconButton size="small" color="error" onClick={() => removeContact(index)}>
                          <DeleteIcon />
                        </IconButton>
                      )}
                    </Box>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      required
                      label="Name"
                      value={contact.name}
                      onChange={(e) => handleContactChange(index, 'name', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Designation"
                      value={contact.designation}
                      onChange={(e) => handleContactChange(index, 'designation', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      required
                      type="email"
                      label="Email"
                      value={contact.email}
                      onChange={(e) => handleContactChange(index, 'email', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      required
                      label="Phone"
                      value={contact.phone}
                      onChange={(e) => handleContactChange(index, 'phone', e.target.value)}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      select
                      label="Primary Contact"
                      value={contact.isPrimary}
                      onChange={(e) => handleContactChange(index, 'isPrimary', e.target.value === 'true')}
                      sx={{ width: 200 }}
                    >
                      <MenuItem value="true">Yes</MenuItem>
                      <MenuItem value="false">No</MenuItem>
                    </TextField>
                  </Grid>
                </React.Fragment>
              ))}

              {/* Action Buttons */}
              <Grid item xs={12}>
                <Box display="flex" gap={2} justifyContent="flex-end" mt={2}>
                  <Button
                    variant="outlined"
                    startIcon={<CancelIcon />}
                    onClick={() => navigate('/clients')}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<SaveIcon />}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Saving...' : 'Save'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ClientFormPage;
