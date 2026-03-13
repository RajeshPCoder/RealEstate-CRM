// client/src/pages/compliance/ComplianceDashboardPage.jsx

import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  LinearProgress,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from '@mui/material';
import {
  AssignmentTurnedIn as ApprovalIcon,
  ErrorOutline as ExpiredIcon,
  NotificationsActive as CriticalIcon,
  Schedule as ReminderIcon,
  FolderOpen as DocumentIcon,
  WarningAmber as WarningIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { clearComplianceError, getComplianceOverview } from '../../store/slices/complianceSlice';

const metricCard = (title, value, icon, color, helper) => ({ title, value, icon, color, helper });

const badgeForDays = (daysUntilExpiry) => {
  if (daysUntilExpiry === null || daysUntilExpiry === undefined) return <Chip size="small" label="No expiry" />;
  if (daysUntilExpiry < 0) return <Chip size="small" label={`Expired ${Math.abs(daysUntilExpiry)}d`} color="error" />;
  if (daysUntilExpiry <= 15) return <Chip size="small" label={`${daysUntilExpiry}d left`} color="error" />;
  if (daysUntilExpiry <= 30) return <Chip size="small" label={`${daysUntilExpiry}d left`} color="warning" />;
  return <Chip size="small" label={`${daysUntilExpiry}d left`} color="info" />;
};

const STATUS_COLORS = {
  'approval-pending': 'warning',
  approved: 'success',
  planning: 'default',
  'design-review': 'info',
  'in-progress': 'primary',
};

const SectionTable = ({ title, rows, emptyText, navigateToDocument }) => (
  <Card>
    <CardContent>
      <Typography variant="h6" gutterBottom>{title}</Typography>
      <Divider sx={{ mb: 2 }} />
      {rows.length === 0 ? (
        <Typography variant="body2" color="text.secondary">{emptyText}</Typography>
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Document</TableCell>
                <TableCell>Project</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Expiry</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((document) => (
                <TableRow key={document._id} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight="medium">{document.name}</Typography>
                    {document.version && <Typography variant="caption" color="text.secondary">{document.version}</Typography>}
                  </TableCell>
                  <TableCell>{document.project?.name || '—'}</TableCell>
                  <TableCell sx={{ textTransform: 'capitalize' }}>{document.category}</TableCell>
                  <TableCell>{badgeForDays(document.daysUntilExpiry)}</TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => navigateToDocument(document)}>
                      Open
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </CardContent>
  </Card>
);

const ComplianceDashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { summary, alerts, projects, isLoading, error } = useSelector((state) => state.compliance);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    dispatch(getComplianceOverview());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearComplianceError());
    }
  }, [error, dispatch]);

  const metrics = useMemo(() => {
    if (!summary) return [];
    return [
      metricCard('Expired Documents', summary.expiredCount, <ExpiredIcon />, 'error.main', 'Immediate attention required'),
      metricCard('Critical 15-Day Alerts', summary.criticalCount, <CriticalIcon />, 'error.main', 'Renew or replace now'),
      metricCard('30-Day Warnings', summary.warningCount, <WarningIcon />, 'warning.main', 'Upcoming renewals'),
      metricCard('Approval Pending Projects', summary.approvalPendingProjects, <ApprovalIcon />, 'warning.main', 'Projects blocked on approvals'),
      metricCard('Approved Projects', summary.approvedProjects, <ApprovalIcon />, 'success.main', 'Ready to move forward'),
      metricCard('Missing Expiry Dates', summary.missingExpiryCount, <DocumentIcon />, 'info.main', 'Compliance docs without expiry'),
    ];
  }, [summary]);

  const actionRequiredRows = [...alerts.expired, ...alerts.critical];

  if (isLoading && !summary) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4">Compliance Dashboard</Typography>
          <Typography variant="body2" color="text.secondary">
            Track statutory approvals, document expiry, and renewal risk across projects.
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button variant="outlined" onClick={() => navigate('/documents')}>All Documents</Button>
          <Button variant="contained" onClick={() => navigate('/documents/new')}>Add Compliance Document</Button>
        </Box>
      </Box>

      {!!summary && (
        <Grid container spacing={2} mb={3}>
          {metrics.map((metric) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={metric.title}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
                    <Box sx={{ color: metric.color }}>{metric.icon}</Box>
                    <Typography variant="h5">{metric.value}</Typography>
                  </Box>
                  <Typography variant="subtitle2">{metric.title}</Typography>
                  <Typography variant="caption" color="text.secondary">{metric.helper}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {!!summary && summary.expiredCount > 0 && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {summary.expiredCount} compliance document(s) have already expired. These should be renewed before they block project execution.
        </Alert>
      )}

      {!!summary && summary.criticalCount > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {summary.criticalCount} document(s) will expire within 15 days. Renewal follow-up should be started now.
        </Alert>
      )}

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ pb: 0 }}>
          <Tabs value={tab} onChange={(_, nextTab) => setTab(nextTab)} sx={{ mb: 2 }}>
            <Tab label="Action Required" />
            <Tab label="Upcoming Renewals" />
            <Tab label="Approval Tracker" />
          </Tabs>
        </CardContent>
      </Card>

      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} lg={7}>
            <SectionTable
              title="Expired & 15-Day Critical Alerts"
              rows={actionRequiredRows}
              emptyText="No critical compliance issues right now."
              navigateToDocument={(document) => navigate(`/documents/${document._id}/edit`)}
            />
          </Grid>
          <Grid item xs={12} lg={5}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>Renewal Checklist</Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography variant="body2" color="text.secondary" paragraph>
                  Use this queue to drive renewal work for labour licences, fire NOCs, insurance, RERA, and other project approvals.
                </Typography>
                <Box display="grid" gap={2}>
                  <Box>
                    <Typography variant="subtitle2">1. Verify project impact</Typography>
                    <Typography variant="caption" color="text.secondary">Identify which active projects will be blocked if the document lapses.</Typography>
                  </Box>
                  <Box>
                    <Typography variant="subtitle2">2. Start renewal collection</Typography>
                    <Typography variant="caption" color="text.secondary">Gather latest drawings, statutory forms, and supporting contracts.</Typography>
                  </Box>
                  <Box>
                    <Typography variant="subtitle2">3. Update expiry metadata</Typography>
                    <Typography variant="caption" color="text.secondary">Once renewed, edit the document and set the new expiry date immediately.</Typography>
                  </Box>
                  <Box>
                    <Typography variant="subtitle2">4. Resolve missing expiries</Typography>
                    <Typography variant="caption" color="text.secondary">Documents with no expiry date will never trigger alerts, so they should be corrected.</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {tab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} lg={7}>
            <SectionTable
              title="30-60 Day Renewal Watchlist"
              rows={[...alerts.warning, ...alerts.watch]}
              emptyText="No medium-term renewals in the next 60 days."
              navigateToDocument={(document) => navigate(`/documents/${document._id}/edit`)}
            />
          </Grid>
          <Grid item xs={12} lg={5}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Missing Expiry Dates</Typography>
                <Divider sx={{ mb: 2 }} />
                {alerts.missingExpiry.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">All compliance documents have expiry tracking.</Typography>
                ) : (
                  <Box display="grid" gap={1.5}>
                    {alerts.missingExpiry.slice(0, 8).map((document) => (
                      <Box key={document._id} display="flex" justifyContent="space-between" alignItems="center">
                        <Box>
                          <Typography variant="body2" fontWeight="medium">{document.name}</Typography>
                          <Typography variant="caption" color="text.secondary">{document.project?.name || 'No project'} · {document.category}</Typography>
                        </Box>
                        <Button size="small" onClick={() => navigate(`/documents/${document._id}/edit`)}>
                          Fix
                        </Button>
                      </Box>
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {tab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Project Approval Tracker</Typography>
                <Divider sx={{ mb: 2 }} />
                <TableContainer component={Paper} variant="outlined">
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Project</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Compliance Docs</TableCell>
                        <TableCell>Expired</TableCell>
                        <TableCell>Critical</TableCell>
                        <TableCell>Next Expiry</TableCell>
                        <TableCell align="right">Progress</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {projects.all.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} align="center">
                            <Typography variant="body2" color="text.secondary" py={2}>No projects available.</Typography>
                          </TableCell>
                        </TableRow>
                      ) : (
                        projects.all
                          .filter((project) => ['approval-pending', 'approved', 'planning', 'design-review'].includes(project.status))
                          .map((project) => (
                            <TableRow key={project._id} hover onClick={() => navigate(`/projects/${project._id}`)} sx={{ cursor: 'pointer' }}>
                              <TableCell>
                                <Typography variant="body2" fontWeight="medium">{project.name}</Typography>
                                <Typography variant="caption" color="text.secondary">{project.projectCode}</Typography>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  size="small"
                                  label={project.status.replace('-', ' ')}
                                  color={STATUS_COLORS[project.status] || 'default'}
                                  sx={{ textTransform: 'capitalize' }}
                                />
                              </TableCell>
                              <TableCell>{project.approvalDocumentCount}</TableCell>
                              <TableCell>{project.expiredDocumentCount}</TableCell>
                              <TableCell>{project.criticalDocumentCount}</TableCell>
                              <TableCell>
                                {project.nextExpiryDays === null ? '—' : badgeForDays(project.nextExpiryDays)}
                              </TableCell>
                              <TableCell align="right" sx={{ minWidth: 160 }}>
                                <Box>
                                  <Typography variant="caption" color="text.secondary">Milestone progress</Typography>
                                  <LinearProgress variant="determinate" value={project.overallProgress || 0} sx={{ mt: 0.5, height: 6, borderRadius: 999 }} />
                                </Box>
                              </TableCell>
                            </TableRow>
                          ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default ComplianceDashboardPage;
