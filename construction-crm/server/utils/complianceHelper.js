// server/utils/complianceHelper.js

const Compliance = require('../models/complianceModel');
const Project = require('../models/projectModel');

const deriveOverallStatus = ({ approvedCount, pendingCount, rejectedCount, expiredCount, totalRequired }) => {
  if (!totalRequired) return 'not-started';
  if (expiredCount > 0 || rejectedCount > 0) return 'attention-required';
  if (approvedCount === totalRequired) return 'approved';
  if (approvedCount > 0 || pendingCount > 0) return 'in-progress';
  return 'not-started';
};

const buildReminderBand = (daysUntilExpiry) => {
  if (daysUntilExpiry === null || daysUntilExpiry === undefined) return 'none';
  if (daysUntilExpiry < 0) return 'expired';
  if (daysUntilExpiry <= 15) return 'critical';
  if (daysUntilExpiry <= 30) return 'warning';
  if (daysUntilExpiry <= 60) return 'watch';
  return 'future';
};

const refreshProjectApprovals = async (projectId) => {
  const items = await Compliance.find({ project: projectId }).sort('expiryDate').lean();

  const requiredItems = items.filter((item) => item.required !== false);
  const approvedCount = requiredItems.filter((item) => item.status === 'approved').length;
  const pendingCount = requiredItems.filter((item) => ['pending', 'submitted', 'renewal-in-progress'].includes(item.status)).length;
  const rejectedCount = requiredItems.filter((item) => item.status === 'rejected').length;
  const expiredCount = requiredItems.filter((item) => item.status === 'expired').length;
  const nextExpiryDate = items
    .filter((item) => item.expiryDate)
    .sort((left, right) => new Date(left.expiryDate) - new Date(right.expiryDate))[0]?.expiryDate || null;

  const totalRequired = requiredItems.length;
  const completionPercentage = totalRequired ? Math.round((approvedCount / totalRequired) * 100) : 0;
  const overallStatus = deriveOverallStatus({ approvedCount, pendingCount, rejectedCount, expiredCount, totalRequired });

  await Project.findByIdAndUpdate(projectId, {
    approvals: {
      overallStatus,
      completionPercentage,
      approvedCount,
      pendingCount,
      rejectedCount,
      expiredCount,
      totalRequired,
      nextExpiryDate,
      lastEvaluatedAt: new Date()
    }
  });

  return {
    overallStatus,
    completionPercentage,
    approvedCount,
    pendingCount,
    rejectedCount,
    expiredCount,
    totalRequired,
    nextExpiryDate
  };
};

const evaluateExpiryAlerts = (items) => {
  return items.map((item) => {
    const daysUntilExpiry = item.expiryDate
      ? Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24))
      : null;

    return {
      ...item,
      daysUntilExpiry,
      reminderBand: buildReminderBand(daysUntilExpiry)
    };
  });
};

module.exports = {
  refreshProjectApprovals,
  evaluateExpiryAlerts,
  buildReminderBand
};
