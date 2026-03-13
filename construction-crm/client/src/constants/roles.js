// client/src/constants/roles.js
// Single source of truth for all user roles on the frontend.
// Import this wherever roles are referenced — never use magic strings.
// Source of truth: USER_ROLES_AND_PERMISSIONS.md

// ── Main Roles ────────────────────────────────────────────────────────────────
export const ROLES = {
  ADMIN:               'admin',
  DIRECTOR:            'director',
  ADMIN_MANAGER:       'admin_manager',
  PROJECT_MANAGER:     'project_manager',
  SITE_COORDINATOR:    'site_coordinator',
  ACCOUNTS_MANAGER:    'accounts_manager',

  // ── Sub-Roles ──────────────────────────────────────────────────────────────
  SITE_ENGINEER:       'site_engineer',
  SITE_SUPERVISOR:     'site_supervisor',
  PURCHASE_OFFICER:    'purchase_officer',
  ACCOUNTS_EXECUTIVE:  'accounts_executive',
  ESTIMATION_ENGINEER: 'estimation_engineer',
  SALES_EXECUTIVE:     'sales_executive',
  DOCUMENT_CONTROLLER: 'document_controller',

  // ── External ───────────────────────────────────────────────────────────────
  CLIENT:              'client',
};

// Role options for dropdowns (ordered: external → field → specialist → management)
export const ROLE_OPTIONS = [
  { value: ROLES.CLIENT,               label: 'Client (External)' },
  { value: ROLES.SITE_SUPERVISOR,      label: 'Site Supervisor' },
  { value: ROLES.SITE_ENGINEER,        label: 'Site Engineer' },
  { value: ROLES.SITE_COORDINATOR,     label: 'Site Coordinator' },
  { value: ROLES.DOCUMENT_CONTROLLER,  label: 'Document Controller' },
  { value: ROLES.ACCOUNTS_EXECUTIVE,   label: 'Accounts Executive' },
  { value: ROLES.PURCHASE_OFFICER,     label: 'Purchase Officer' },
  { value: ROLES.SALES_EXECUTIVE,      label: 'Sales Executive' },
  { value: ROLES.ESTIMATION_ENGINEER,  label: 'Estimation Engineer' },
  { value: ROLES.ACCOUNTS_MANAGER,     label: 'Accounts Manager' },
  { value: ROLES.PROJECT_MANAGER,      label: 'Project Manager' },
  { value: ROLES.ADMIN_MANAGER,        label: 'Admin Manager' },
  { value: ROLES.DIRECTOR,             label: 'Director' },
  { value: ROLES.ADMIN,                label: 'Admin' },
];

// Convenience groupings for frontend UI visibility checks
export const ROLE_GROUPS = {
  SALES: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.SALES_EXECUTIVE,
  ],
  FINANCE: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.ACCOUNTS_MANAGER, ROLES.ACCOUNTS_EXECUTIVE,
  ],
  PROJECTS: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER,
  ],
  SITE: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER, ROLES.SITE_COORDINATOR,
    ROLES.SITE_ENGINEER, ROLES.SITE_SUPERVISOR,
  ],
  ESTIMATION: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER, ROLES.ESTIMATION_ENGINEER,
  ],
  PROCUREMENT: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PURCHASE_OFFICER,
  ],
  MANAGEMENT: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
  ],
  EXECUTIVE: [
    ROLES.ADMIN, ROLES.DIRECTOR,
  ],
  ADMIN_ONLY: [ROLES.ADMIN],
  INTERNAL: [
    ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
    ROLES.PROJECT_MANAGER, ROLES.SITE_COORDINATOR, ROLES.ACCOUNTS_MANAGER,
    ROLES.SITE_ENGINEER, ROLES.SITE_SUPERVISOR, ROLES.PURCHASE_OFFICER,
    ROLES.ACCOUNTS_EXECUTIVE, ROLES.ESTIMATION_ENGINEER,
    ROLES.SALES_EXECUTIVE, ROLES.DOCUMENT_CONTROLLER,
  ],
};
