// server/constants/roles.js
// Single source of truth for all user roles in the system.
// Import this wherever roles are referenced — never use magic strings.
// Source of truth: USER_ROLES_AND_PERMISSIONS.md

const ROLES = {
  // ── Main Roles ──────────────────────────────────────────────────────────────
  ADMIN:               'admin',               // Full system access, system settings
  DIRECTOR:            'director',            // Executive management, high-value approvals
  ADMIN_MANAGER:       'admin_manager',       // Daily operations, project coordination
  PROJECT_MANAGER:     'project_manager',     // Single project end-to-end management
  SITE_COORDINATOR:    'site_coordinator',    // On-site execution and daily supervision
  ACCOUNTS_MANAGER:    'accounts_manager',    // Financial management, invoices, payments

  // ── Sub-Roles ────────────────────────────────────────────────────────────────
  SITE_ENGINEER:       'site_engineer',       // Technical supervision, quality checks
  SITE_SUPERVISOR:     'site_supervisor',     // Field supervision, labor, attendance
  PURCHASE_OFFICER:    'purchase_officer',    // Vendor management, procurement
  ACCOUNTS_EXECUTIVE:  'accounts_executive',  // Invoice entry, payment recording
  ESTIMATION_ENGINEER: 'estimation_engineer', // Material estimation, BOQ preparation
  SALES_EXECUTIVE:     'sales_executive',     // Lead management, client onboarding
  DOCUMENT_CONTROLLER: 'document_controller', // Document filing, version control

  // ── External ─────────────────────────────────────────────────────────────────
  CLIENT:              'client',              // External client portal (read-only own data)
};

// Convenience groupings used in route authorization.
// Each group maps to a real-world responsibility cluster from the permission matrix.
const ROLE_GROUPS = {
  // Lead & client management (sales team + management)
  SALES: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.SALES_EXECUTIVE,
  ],

  // Financial access — invoices, payments, cost reports
  FINANCE: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.ACCOUNTS_MANAGER, ROLES.ACCOUNTS_EXECUTIVE,
  ],

  // Project creation and management
  PROJECTS: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER,
  ],

  // Site-level access — tasks, progress, photos
  SITE: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER, ROLES.SITE_COORDINATOR,
    ROLES.SITE_ENGINEER, ROLES.SITE_SUPERVISOR,
  ],

  // Estimation creation and AI tools
  ESTIMATION: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER, ROLES.ESTIMATION_ENGINEER,
  ],

  // Vendor and procurement management
  PROCUREMENT: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PURCHASE_OFFICER,
  ],

  // Management level — delete leads, sensitive reports, bulk actions
  MANAGEMENT: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
  ],

  // Executive level — delete clients, approve >50L quotations
  EXECUTIVE: [
    ROLES.ADMIN, ROLES.DIRECTOR,
  ],

  // Admin only — system settings, user management, API keys
  ADMIN_ONLY: [ROLES.ADMIN],

  // All internal staff (every role except external clients)
  INTERNAL: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER, ROLES.SITE_COORDINATOR, ROLES.ACCOUNTS_MANAGER,
    ROLES.SITE_ENGINEER, ROLES.SITE_SUPERVISOR, ROLES.PURCHASE_OFFICER,
    ROLES.ACCOUNTS_EXECUTIVE, ROLES.ESTIMATION_ENGINEER,
    ROLES.SALES_EXECUTIVE, ROLES.DOCUMENT_CONTROLLER,
  ],
};

// All valid role values as an array — used in Mongoose enum
const ALL_ROLES = Object.values(ROLES);

// Backward compatibility map for legacy role values from early phases.
// This allows existing users to keep working without immediate DB migration.
const LEGACY_ROLE_ALIASES = {
  manager: ROLES.ADMIN_MANAGER,
  accountant: ROLES.ACCOUNTS_MANAGER,
  labor_supervisor: ROLES.SITE_SUPERVISOR,
  viewer: ROLES.CLIENT,
};

const resolveRole = (role) => LEGACY_ROLE_ALIASES[role] || role;

module.exports = { ROLES, ROLE_GROUPS, ALL_ROLES, LEGACY_ROLE_ALIASES, resolveRole };
