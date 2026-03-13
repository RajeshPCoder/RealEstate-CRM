// client/src/pages/documents/DocumentFormPage.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Box, Button, Card, CardContent, Typography, Grid,
  TextField, MenuItem, CircularProgress, Divider
} from '@mui/material';
import { ArrowBack as BackIcon, Save as SaveIcon } from '@mui/icons-material';
import { toast } from 'react-toastify';
import {
  getDocument, createDocument, updateDocument,
  clearError, clearSuccess, clearCurrentDocument
} from '../../store/slices/documentSlice';
import { getProjects } from '../../store/slices/projectSlice';

const CATEGORIES = [
  { value: 'architectural', label: 'Architectural' },
  { value: 'structural',    label: 'Structural' },
  { value: 'mep',           label: 'MEP' },
  { value: 'approval',      label: 'Approval' },
  { value: 'legal',         label: 'Legal' },
  { value: 'contract',      label: 'Contract' },
  { value: 'report',        label: 'Report' },
  { value: 'estimation',    label: 'Estimation' },
  { value: 'other',         label: 'Other' },
];

const INIT = {
  project: '', name: '', category: 'other', description: '',
  version: 'v1', expiryDate: '', fileUrl: '', fileName: '', tags: '',
};

const DocumentFormPage = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { id }    = useParams();
  const [qparams] = useSearchParams();
  const preProject = qparams.get('project') || '';
  const isEdit    = Boolean(id);

  const { currentDocument, isLoading, error, success } = useSelector((s) => s.documents);
  const { projects }                                   = useSelector((s) => s.projects);

  const [form, setForm] = useState({ ...INIT, project: preProject });
  const [errors, setErrors] = useState({});
  const [saved, setSaved]   = useState(false);

  useEffect(() => {
    dispatch(getProjects({ limit: 100 }));
    if (isEdit) dispatch(getDocument(id));
    return () => dispatch(clearCurrentDocument());
  }, [dispatch, id, isEdit]);

  useEffect(() => {
    if (isEdit && currentDocument) {
      setForm({
        project:     currentDocument.project?._id || currentDocument.project || '',
        name:        currentDocument.name || '',
        category:    currentDocument.category || 'other',
        description: currentDocument.description || '',
        version:     currentDocument.version || 'v1',
        expiryDate:  currentDocument.expiryDate ? currentDocument.expiryDate.split('T')[0] : '',
        fileUrl:     currentDocument.fileUrl  || '',
        fileName:    currentDocument.fileName || '',
        tags:        (currentDocument.tags || []).join(', '),
      });
    }
  }, [currentDocument, isEdit]);

  useEffect(() => {
    if (error)   { toast.error(error);   dispatch(clearError()); }
    if (success && saved) {
      toast.success(isEdit ? 'Document updated!' : 'Document created!');
      dispatch(clearSuccess());
      navigate('/documents');
    }
  }, [error, success, saved, isEdit, navigate, dispatch]);

  const validate = () => {
    const e = {};
    if (!form.project)       e.project  = 'Project is required';
    if (!form.name.trim())   e.name     = 'Name is required';
    if (!form.category)      e.category = 'Category is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      project:     form.project,
      name:        form.name,
      category:    form.category,
      description: form.description,
      version:     form.version,
      fileUrl:     form.fileUrl,
      fileName:    form.fileName,
      tags:        form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };
    if (form.expiryDate) payload.expiryDate = form.expiryDate;

    setSaved(true);
    if (isEdit) {
      dispatch(updateDocument({ id, documentData: payload }));
    } else {
      dispatch(createDocument(payload));
    }
  };

  const showExpiryField = ['approval', 'legal', 'contract'].includes(form.category);

  if (isLoading && isEdit && !currentDocument) {
    return <Box display="flex" justifyContent="center" mt={8}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Button startIcon={<BackIcon />} onClick={() => navigate('/documents')} sx={{ mb: 2 }}>
        Back to Documents
      </Button>

      <Typography variant="h4" gutterBottom>
        {isEdit ? 'Edit Document' : 'Add Document'}
      </Typography>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>

              {/* Project */}
              <Grid item xs={12} md={6}>
                <TextField
                  select fullWidth required size="small" label="Project"
                  value={form.project}
                  onChange={handleChange('project')}
                  error={!!errors.project} helperText={errors.project}
                >
                  <MenuItem value="">Select Project</MenuItem>
                  {projects.map((p) => (
                    <MenuItem key={p._id} value={p._id}>
                      {p.name} ({p.projectCode})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Category */}
              <Grid item xs={12} md={6}>
                <TextField
                  select fullWidth required size="small" label="Category"
                  value={form.category}
                  onChange={handleChange('category')}
                  error={!!errors.category} helperText={errors.category}
                >
                  {CATEGORIES.map(({ value, label }) => (
                    <MenuItem key={value} value={value}>{label}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Name */}
              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth required size="small" label="Document Name"
                  value={form.name}
                  onChange={handleChange('name')}
                  error={!!errors.name} helperText={errors.name}
                />
              </Grid>

              {/* Version */}
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth size="small" label="Version"
                  placeholder="e.g. v1, Rev-2"
                  value={form.version}
                  onChange={handleChange('version')}
                />
              </Grid>

              {/* Description */}
              <Grid item xs={12}>
                <TextField
                  fullWidth multiline rows={3} size="small" label="Description"
                  value={form.description}
                  onChange={handleChange('description')}
                />
              </Grid>

              {/* Tags */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth size="small" label="Tags (comma-separated)"
                  placeholder="e.g. floor-plan, approved, revision-2"
                  value={form.tags}
                  onChange={handleChange('tags')}
                />
              </Grid>

              {/* Expiry date – shown for approval/legal/contract */}
              {showExpiryField && (
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth size="small" label="Expiry Date" type="date"
                    InputLabelProps={{ shrink: true }}
                    value={form.expiryDate}
                    onChange={handleChange('expiryDate')}
                    helperText="Compliance alerts use this date for 15-day, 30-day, and 60-day reminders."
                  />
                </Grid>
              )}

              {showExpiryField && (
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">
                    Use categories like Approval, Legal, and Contract for statutory documents such as building plan approvals, fire NOCs, labour licences, insurance, and RERA paperwork.
                  </Typography>
                </Grid>
              )}

              {/* File reference */}
              <Grid item xs={12}>
                <Divider sx={{ my: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    File Reference (URL / upload in Phase 9)
                  </Typography>
                </Divider>
              </Grid>
              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth size="small" label="File URL"
                  placeholder="https://…"
                  value={form.fileUrl}
                  onChange={handleChange('fileUrl')}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth size="small" label="File Name"
                  placeholder="document.pdf"
                  value={form.fileName}
                  onChange={handleChange('fileName')}
                />
              </Grid>

              {/* Actions */}
              <Grid item xs={12}>
                <Box display="flex" gap={2} justifyContent="flex-end">
                  <Button onClick={() => navigate('/documents')}>Cancel</Button>
                  <Button
                    type="submit" variant="contained" startIcon={<SaveIcon />}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Saving…' : isEdit ? 'Update Document' : 'Create Document'}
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

export default DocumentFormPage;
