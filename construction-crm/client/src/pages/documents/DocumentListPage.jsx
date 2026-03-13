// client/src/pages/documents/DocumentListPage.jsx

import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box, Button, Typography, Table, TableHead, TableRow, TableCell,
  TableBody, IconButton, Chip, TextField, MenuItem, Tooltip,
  Pagination, CircularProgress, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, FormControlLabel, Switch, Paper,
  TableContainer
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  Archive as ArchiveIcon, OpenInNew as ViewIcon
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import {
  getDocuments, archiveDocument, deleteDocument,
  clearError, clearSuccess
} from '../../store/slices/documentSlice';
import { getProjects } from '../../store/slices/projectSlice';

const CATEGORY_LABELS = {
  architectural: 'Architectural', structural: 'Structural', mep: 'MEP',
  approval: 'Approval', legal: 'Legal', contract: 'Contract',
  report: 'Report', estimation: 'Estimation', other: 'Other',
};

const expiryBadge = (doc) => {
  if (!doc.expiryDate) return null;
  const days = Math.floor((new Date(doc.expiryDate) - new Date()) / 86400000);
  if (days < 0)  return <Chip label="Expired"   color="error"   size="small" />;
  if (days <= 30) return <Chip label={`${days}d`} color="warning" size="small" />;
  return null;
};

const DocumentListPage = () => {
  const dispatch     = useDispatch();
  const navigate     = useNavigate();
  const [params]     = useSearchParams();
  const preProject   = params.get('project') || '';

  const { documents, totalPages, isLoading, error, success } = useSelector((s) => s.documents);
  const { projects }                                          = useSelector((s) => s.projects);

  const [page, setPage]             = useState(1);
  const [search, setSearch]         = useState('');
  const [filterProject, setFilterProject] = useState(preProject);
  const [filterCategory, setFilterCat]    = useState('');
  const [showArchived, setShowArchived]   = useState(false);
  const [deleteDialog, setDeleteDialog]   = useState(null);

  const fetchDocs = useCallback(() => {
    const q = { page, limit: 10 };
    if (search)        q.search = search;
    if (filterProject) q.project = filterProject;
    if (filterCategory) q.category = filterCategory;
    if (showArchived)   q.isArchived = true;
    dispatch(getDocuments(q));
  }, [dispatch, page, search, filterProject, filterCategory, showArchived]);

  useEffect(() => { fetchDocs(); }, [fetchDocs]);

  useEffect(() => {
    dispatch(getProjects({ limit: 100 }));
  }, [dispatch]);

  useEffect(() => {
    if (error)   { toast.error(error);   dispatch(clearError());   }
    if (success) { toast.success('Done'); dispatch(clearSuccess()); fetchDocs(); }
  }, [error, success, dispatch, fetchDocs]);

  const handleClear = () => {
    setSearch(''); setFilterProject(preProject); setFilterCat('');
    setShowArchived(false); setPage(1);
  };

  const handleArchive = (id) => {
    dispatch(archiveDocument(id));
  };

  const confirmDelete = () => {
    dispatch(deleteDocument(deleteDialog));
    setDeleteDialog(null);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Documents</Typography>
        <Button
          variant="contained" startIcon={<AddIcon />}
          onClick={() => navigate(filterProject ? `/documents/new?project=${filterProject}` : '/documents/new')}
        >
          Add Document
        </Button>
      </Box>

      {/* Filters */}
      <Box display="flex" flexWrap="wrap" gap={2} mb={3}>
        <TextField
          size="small" label="Search" value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          sx={{ minWidth: 200 }}
        />
        <TextField
          select size="small" label="Project" value={filterProject}
          onChange={(e) => { setFilterProject(e.target.value); setPage(1); }}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">All Projects</MenuItem>
          {projects.map((p) => (
            <MenuItem key={p._id} value={p._id}>{p.name} ({p.projectCode})</MenuItem>
          ))}
        </TextField>
        <TextField
          select size="small" label="Category" value={filterCategory}
          onChange={(e) => { setFilterCat(e.target.value); setPage(1); }}
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="">All Categories</MenuItem>
          {Object.entries(CATEGORY_LABELS).map(([v, l]) => (
            <MenuItem key={v} value={v}>{l}</MenuItem>
          ))}
        </TextField>
        <FormControlLabel
          control={<Switch checked={showArchived} onChange={(e) => { setShowArchived(e.target.checked); setPage(1); }} />}
          label="Show Archived"
        />
        <Button size="small" onClick={handleClear}>Clear</Button>
      </Box>

      {isLoading ? (
        <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#fafafa' }}>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Project</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Version</strong></TableCell>
                <TableCell><strong>Expiry</strong></TableCell>
                <TableCell><strong>Uploaded By</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {documents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <Typography color="text.secondary" py={3}>No documents found.</Typography>
                  </TableCell>
                </TableRow>
              ) : documents.map((doc) => (
                <TableRow key={doc._id} hover sx={{ opacity: doc.isArchived ? 0.6 : 1 }}>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="body2" fontWeight="medium">{doc.name}</Typography>
                      {doc.isArchived && <Chip label="Archived" size="small" color="default" />}
                    </Box>
                    {doc.description && (
                      <Typography variant="caption" color="text.secondary">{doc.description}</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{doc.project?.name || '—'}</Typography>
                    <Typography variant="caption" color="text.secondary">{doc.project?.projectCode}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={CATEGORY_LABELS[doc.category] || doc.category}
                      size="small" variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{doc.version || 'v1'}</Typography>
                  </TableCell>
                  <TableCell>
                    {doc.expiryDate ? (
                      <Box>
                        <Typography variant="caption">{new Date(doc.expiryDate).toLocaleDateString('en-IN')}</Typography>
                        <Box mt={0.3}>{expiryBadge(doc)}</Box>
                      </Box>
                    ) : '—'}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{doc.uploadedBy?.name || '—'}</Typography>
                  </TableCell>
                  <TableCell align="center">
                    {doc.fileUrl && (
                      <Tooltip title="View File">
                        <IconButton size="small" href={doc.fileUrl} target="_blank">
                          <ViewIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => navigate(`/documents/${doc._id}/edit`)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    {!doc.isArchived && (
                      <Tooltip title="Archive">
                        <IconButton size="small" color="warning" onClick={() => handleArchive(doc._id)}>
                          <ArchiveIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                    <Tooltip title="Delete">
                      <IconButton size="small" color="error" onClick={() => setDeleteDialog(doc._id)}>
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

      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination count={totalPages} page={page} onChange={(_, v) => setPage(v)} color="primary" />
        </Box>
      )}

      {/* Delete Confirm */}
      <Dialog open={!!deleteDialog} onClose={() => setDeleteDialog(null)}>
        <DialogTitle>Delete Document</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Permanently delete this document? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DocumentListPage;
