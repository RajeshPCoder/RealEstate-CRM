# Project Diary Entry - Ready to Print

## Consultation Entry (for diary page)

Consultation No: 2  
Date: 28-01-2026  
Time: 11:00 AM

Details of works done on the project:
Prepared initial project planning documents covering objective, scope, module breakdown, lifecycle mapping, and phase-wise execution plan. Discussed role hierarchy and permission expectations for CRM workflows with focus on controlled access by responsibility. Finalized MERN stack and approved basic folder structure for backend (config, models, controllers, routes, middleware, utils) and frontend (pages, services, store, components).

Signature of the Student(s):  
__________________________     __________________________

Instructions/Tasks given by the Guide:
1. Start Phase 1 implementation with authentication and role-based access.
2. Create User schema, auth routes, and JWT token flow.
3. Keep module boundaries clear and avoid feature creep outside CRM scope.
4. Prepare role-wise access matrix for review in next consultation.

Date/Time of Next Discussion: 04-02-2026, 11:00 AM  
Project Progress: 12%

(Signature of the Guide with Date)

---

## Annexure A - Project Concept Note

Project Title: Real Estate Construction CRM with Project and Compliance Management

Problem Statement:
Construction teams often manage leads, client records, approvals, and project updates across spreadsheets, chat apps, and paper files. This causes missed follow-ups, poor visibility, and delay in approvals.

Proposed Solution:
Build a centralized CRM that handles lead-to-client conversion, project planning, document management, and compliance tracking in one web platform.

Expected Outcome:
- Better operational visibility
- Fewer missed approvals and renewals
- Better coordination between office and site teams

---

## Annexure B - Objectives and Scope

Objectives:
1. Build secure role-based access and authentication.
2. Build lead and client management workflows.
3. Build project creation and milestone tracking.
4. Build document and compliance monitoring workflows.

In Scope (initial phases):
- User auth and role control
- Leads and clients
- Projects and milestones
- Documents and compliance alerts

Out of Scope (initial phases):
- Payroll/HR processing
- Full ERP accounting
- Native mobile app release

Success Criteria:
- End-to-end lead to project flow works
- Role-based access enforced
- Approval and expiry records are visible in dashboard form

---

## Annexure C - Module Breakdown

1. Authentication and Access Control
- Login, token validation, protected routes, role checks

2. Lead Management
- Lead capture, interactions, follow-up tracking, conversion

3. Client Management
- Client profile, contacts, notes, relationship history

4. Project Management
- Project creation, budget/timeline/specs, team assignment, milestones

5. Document Management
- Categorized document records, archive flow, expiry metadata

6. Compliance Tracking
- Approval status, expiry watch, renewal actions, alert buckets

---

## Annexure D - Lifecycle Mapping (Construction to CRM)

Pre-sales / enquiry stage
- CRM Module: Leads
- Output: qualified requirement and follow-up plan

Client onboarding stage
- CRM Module: Clients
- Output: client profile and contact records

Planning and design stage
- CRM Module: Projects
- Output: project baseline with scope, budget, timeline

Document and legal stage
- CRM Module: Documents + Compliance
- Output: organized records and approval status visibility

Execution monitoring stage
- CRM Module: Milestones + Notes
- Output: progress and issue tracking

---

## Annexure E - Phase Plan Shared with Guide

Phase 1
- Authentication and role-based access

Phase 2
- Lead and client modules

Phase 3
- Project and document modules

Phase 4
- Compliance and approval tracking module

Checkpoint Logic:
- Demonstrate each phase before moving to next
- Keep APIs and UI aligned by module
- Validate role permissions in each phase

---

## Annexure F - Role Hierarchy and Permission Expectations

Top-level governance roles:
- Admin, Director, Admin Manager

Execution roles:
- Project Manager, Site Coordinator, Site Engineer, Site Supervisor

Support roles:
- Sales Executive, Accounts roles, Purchase Officer, Document Controller

Permission Principles:
1. Least privilege access.
2. Project-scoped visibility for execution roles.
3. Critical actions limited to management roles.
4. Approval/compliance actions logged and reviewable.

---

## Annexure G - Technology Decision Note

Selected Stack:
- MongoDB
- Express.js
- React.js
- Node.js

Reason for MERN:
- Fast development for modular business workflows
- Strong API-first architecture
- Easy frontend-backend separation
- Scalable for phase-wise expansion

Architecture Direction:
- React frontend consumes REST APIs
- Backend split into models/controllers/routes/middleware
- Validation and authorization enforced per route

---

## Annexure H - Folder Structure Finalized in Meeting

Backend:
- config
- models
- controllers
- routes
- middleware
- utils

Frontend:
- pages (module-based)
- services
- store/slices
- components
- utils

Standardization Decision:
- Keep module names consistent across frontend and backend
- Use explicit route prefixes per module
- Keep schema validation and access control centralized

---

## Short Script to Speak During Review (1 minute)

In this consultation, we finalized the project scope as a department-focused Construction CRM. We documented objectives, in-scope modules, lifecycle mapping, role hierarchy, and phase execution strategy. We selected MERN as the stack and fixed a module-first folder structure to keep development scalable and clean. We also aligned permission expectations with business roles so implementation can proceed with proper access control from Phase 1 onward.
