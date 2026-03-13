// client/src/services/complianceService.js

import documentService from './documentService';
import projectService from './projectService';

const COMPLIANCE_CATEGORIES = ['approval', 'legal', 'contract'];

const sortByDaysAscending = (documents) => {
  return [...documents].sort((left, right) => {
    const leftDays = left.daysUntilExpiry ?? Number.MAX_SAFE_INTEGER;
    const rightDays = right.daysUntilExpiry ?? Number.MAX_SAFE_INTEGER;
    return leftDays - rightDays;
  });
};

const normalizeDays = (document) => {
  if (!document.expiryDate) {
    return { ...document, daysUntilExpiry: null, reminderBand: 'none' };
  }

  const now = new Date();
  const expiry = new Date(document.expiryDate);
  const daysUntilExpiry = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));

  let reminderBand = 'future';
  if (daysUntilExpiry < 0) reminderBand = 'expired';
  else if (daysUntilExpiry <= 15) reminderBand = 'critical';
  else if (daysUntilExpiry <= 30) reminderBand = 'warning';
  else if (daysUntilExpiry <= 60) reminderBand = 'watch';

  return { ...document, daysUntilExpiry, reminderBand };
};

const complianceService = {
  getComplianceOverview: async () => {
    const [expiring60, approvalDocs, legalDocs, contractDocs, projects] = await Promise.all([
      documentService.getExpiringDocuments(60),
      documentService.getDocuments({ category: 'approval', limit: 200 }),
      documentService.getDocuments({ category: 'legal', limit: 200 }),
      documentService.getDocuments({ category: 'contract', limit: 200 }),
      projectService.getProjects({ limit: 200 })
    ]);

    const allComplianceDocs = [
      ...(approvalDocs.data || []),
      ...(legalDocs.data || []),
      ...(contractDocs.data || [])
    ]
      .filter((document, index, list) => list.findIndex((item) => item._id === document._id) === index)
      .map(normalizeDays);

    const expiringDocuments = sortByDaysAscending(
      (expiring60.data || []).map(normalizeDays)
    );

    const expiredDocuments = allComplianceDocs.filter((document) => document.reminderBand === 'expired');
    const criticalDocuments = allComplianceDocs.filter((document) => document.reminderBand === 'critical');
    const warningDocuments = allComplianceDocs.filter((document) => document.reminderBand === 'warning');
    const watchDocuments = allComplianceDocs.filter((document) => document.reminderBand === 'watch');
    const missingExpiryDocuments = allComplianceDocs.filter((document) => !document.expiryDate);

    const projectRows = (projects.data || []).map((project) => {
      const relatedDocuments = allComplianceDocs.filter((document) => document.project?._id === project._id || document.project === project._id);
      return {
        ...project,
        approvalDocumentCount: relatedDocuments.filter((document) => COMPLIANCE_CATEGORIES.includes(document.category)).length,
        expiredDocumentCount: relatedDocuments.filter((document) => document.reminderBand === 'expired').length,
        criticalDocumentCount: relatedDocuments.filter((document) => document.reminderBand === 'critical').length,
        nextExpiryDays: relatedDocuments
          .filter((document) => typeof document.daysUntilExpiry === 'number')
          .sort((left, right) => left.daysUntilExpiry - right.daysUntilExpiry)[0]?.daysUntilExpiry ?? null,
      };
    });

    return {
      summary: {
        totalComplianceDocuments: allComplianceDocs.length,
        expiredCount: expiredDocuments.length,
        criticalCount: criticalDocuments.length,
        warningCount: warningDocuments.length,
        watchCount: watchDocuments.length,
        missingExpiryCount: missingExpiryDocuments.length,
        approvalPendingProjects: projectRows.filter((project) => project.status === 'approval-pending').length,
        approvedProjects: projectRows.filter((project) => project.status === 'approved').length,
      },
      alerts: {
        expired: expiredDocuments,
        critical: criticalDocuments,
        warning: warningDocuments,
        watch: watchDocuments,
        missingExpiry: missingExpiryDocuments,
        expiring: expiringDocuments,
      },
      projects: {
        approvalPending: projectRows.filter((project) => project.status === 'approval-pending'),
        approved: projectRows.filter((project) => project.status === 'approved'),
        all: projectRows,
      },
    };
  },
};

export default complianceService;
