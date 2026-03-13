// server/utils/complianceScheduler.js
// Lightweight daily scheduler for compliance expiry checks.
// This avoids adding external cron dependencies while still providing automated alert generation.

const Compliance = require('../models/complianceModel');
const { evaluateExpiryAlerts, refreshProjectApprovals } = require('./complianceHelper');

const DAY_MS = 24 * 60 * 60 * 1000;

const runComplianceCheck = async () => {
  const now = new Date();
  const cutoff = new Date(now);
  cutoff.setDate(cutoff.getDate() + 60);

  const records = await Compliance.find({
    required: true,
    expiryDate: { $lte: cutoff }
  }).lean();

  const alerts = evaluateExpiryAlerts(records);
  const impactedProjects = [...new Set(records.map((record) => String(record.project)).filter(Boolean))];

  // Mark records as expired when their expiry date has passed.
  await Compliance.updateMany(
    {
      expiryDate: { $lt: now },
      status: { $ne: 'expired' }
    },
    {
      status: 'expired'
    }
  );

  for (const projectId of impactedProjects) {
    await refreshProjectApprovals(projectId);
  }

  const summary = {
    expired: alerts.filter((item) => item.reminderBand === 'expired').length,
    critical: alerts.filter((item) => item.reminderBand === 'critical').length,
    warning: alerts.filter((item) => item.reminderBand === 'warning').length,
    watch: alerts.filter((item) => item.reminderBand === 'watch').length
  };

  if (records.length > 0) {
    console.log(`[ComplianceScheduler] ${new Date().toISOString()} | expired=${summary.expired} critical=${summary.critical} warning=${summary.warning} watch=${summary.watch}`);
  }

  return { alerts, summary };
};

const startComplianceScheduler = () => {
  runComplianceCheck().catch((error) => {
    console.error('[ComplianceScheduler] initial run failed:', error.message);
  });

  const intervalId = setInterval(() => {
    runComplianceCheck().catch((error) => {
      console.error('[ComplianceScheduler] scheduled run failed:', error.message);
    });
  }, DAY_MS);

  return intervalId;
};

module.exports = {
  runComplianceCheck,
  startComplianceScheduler
};
