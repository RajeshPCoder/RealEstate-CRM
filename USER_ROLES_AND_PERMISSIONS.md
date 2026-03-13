# Construction CRM - User Roles & Permissions

## 📋 Table of Contents
1. [Role Hierarchy](#role-hierarchy)
2. [Main Roles](#main-roles)
3. [Sub-Roles](#sub-roles)
4. [Permission Matrix](#permission-matrix)
5. [Role-Based Access Control (RBAC)](#role-based-access-control)
6. [Use Cases by Role](#use-cases-by-role)
7. [Role Assignment Workflow](#role-assignment-workflow)

---

## 🎭 Role Hierarchy

```
┌─────────────────────────────────────────────────────────┐
│                    SYSTEM ADMIN                         │
│              (Complete System Access)                   │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼────────┐  ┌───────▼────────┐  ┌──────▼──────┐
│   DIRECTOR     │  │  ADMIN MANAGER │  │   ACCOUNTS  │
│   (Business)   │  │  (Operations)  │  │   MANAGER   │
└───────┬────────┘  └───────┬────────┘  └──────┬──────┘
        │                   │                   │
        │           ┌───────┴────────┐          │
        │           │                │          │
┌───────▼────────┐  │  ┌─────────────▼──────────▼─────┐
│ PROJECT        │  │  │      SITE COORDINATOR        │
│ MANAGER        │  │  │      (On-site execution)      │
└───────┬────────┘  │  └─────────────┬────────────────┘
        │           │                │
        │           │        ┌───────┴────────┐
        │           │        │                │
┌───────▼────────┐  │  ┌─────▼──────┐  ┌─────▼──────┐
│ SITE ENGINEER  │  │  │  PURCHASE  │  │  ACCOUNTS  │
└────────────────┘  │  │  OFFICER   │  │  EXECUTIVE │
                    │  └────────────┘  └────────────┘
            ┌───────▼────────┐
            │   SITE         │
            │   SUPERVISOR   │
            └────────────────┘
```

---

## 👥 Main Roles

### 1️⃣ SYSTEM ADMIN
**Level**: Highest Authority  
**Count**: 1-2 per organization

#### Responsibilities:
- Complete system configuration
- User management (create, edit, delete all users)
- Role assignment and permission management
- System settings and integrations
- Backup and data management
- Security and compliance oversight
- Audit logs monitoring

#### Access Rights:
✅ **FULL ACCESS** to all modules  
✅ Create/Edit/Delete any record  
✅ View all financial data  
✅ System configuration  
✅ API key management  
✅ Export all data  

#### Dashboard Widgets:
- Total users by role
- System health metrics
- API usage statistics
- Storage usage
- Security alerts
- Recent user activities

---

### 2️⃣ DIRECTOR / OWNER
**Level**: Executive Management  
**Count**: 1-5 per organization

#### Responsibilities:
- Business strategy and decisions
- Project approval and oversight
- Financial oversight (P&L, budgets)
- Client relationship management (high-value)
- Vendor contract approval
- Final quotation approval
- Business performance review

#### Access Rights:
✅ View all projects and financials  
✅ Approve high-value quotations (>₹50 lakhs)  
✅ Approve vendor contracts  
✅ View all reports and analytics  
✅ Access AI insights and recommendations  
✅ Client management  
✅ Lead management  
❌ Cannot delete projects  
❌ Cannot access system settings  

#### Dashboard Widgets:
- Total project value
- Active projects count
- Monthly revenue
- Profit margins
- Pending approvals
- Top clients
- Vendor performance summary
- Cash flow status

---

### 3️⃣ ADMIN MANAGER / OPERATIONS MANAGER
**Level**: Middle Management  
**Count**: 2-5 per organization

#### Responsibilities:
- Daily operations management
- Project coordination
- Resource allocation
- Vendor management
- Client communication
- Document management
- Team coordination
- Compliance tracking

#### Access Rights:
✅ Create and manage projects  
✅ Assign site coordinators  
✅ Manage vendors  
✅ Create quotations (up to ₹50 lakhs)  
✅ Manage tasks and milestones  
✅ View project financials  
✅ Upload documents  
✅ Generate reports  
❌ Cannot delete projects  
❌ Cannot approve high-value quotations  
❌ Limited user management (only view)  

#### Dashboard Widgets:
- Projects by status
- Pending tasks
- Vendor pending payments
- Document expiry alerts
- Resource allocation chart
- Team performance metrics

---

### 4️⃣ PROJECT MANAGER
**Level**: Project Leadership  
**Count**: 1 per major project

#### Responsibilities:
- Single project end-to-end management
- Site coordinator supervision
- Timeline and milestone tracking
- Budget monitoring for assigned project
- Client updates and coordination
- Quality control oversight
- Risk management
- Vendor coordination for project

#### Access Rights:
✅ Full access to assigned projects  
✅ Create and assign tasks  
✅ Update milestones  
✅ View project financials  
✅ Upload project documents  
✅ Create material estimations  
✅ Track invoices for assigned project  
✅ Generate project reports  
❌ Cannot delete projects  
❌ Cannot access other projects  
❌ Cannot approve quotations  

#### Dashboard Widgets:
- Assigned projects overview
- Task completion rate
- Budget vs actual cost
- Upcoming milestones
- Pending approvals
- Team workload

---

### 5️⃣ SITE COORDINATOR / SITE-IN-CHARGE
**Level**: On-site Management  
**Count**: 1-2 per active project

#### Responsibilities:
- Daily site supervision
- Task execution and updates
- Material requirement coordination
- Labor management
- Daily progress reporting
- Safety compliance
- Quality checks
- Issue escalation

#### Access Rights:
✅ View assigned projects  
✅ Update task status  
✅ Mark milestone progress  
✅ Upload site photos  
✅ Create material requests  
✅ Update daily progress  
✅ Add site notes  
✅ View project documents  
❌ Cannot edit project details  
❌ Cannot view financials (costs)  
❌ Cannot create quotations  
❌ Cannot manage vendors  

#### Dashboard Widgets:
- Today's tasks
- Pending tasks
- Material requests status
- Site attendance
- Safety checklist
- Weather updates
- Milestone deadlines

---

### 6️⃣ ACCOUNTS MANAGER
**Level**: Financial Management  
**Count**: 1-3 per organization

#### Responsibilities:
- Invoice management
- Payment tracking and reconciliation
- Vendor payment processing
- Client payment follow-ups
- Financial reporting
- Tax compliance (GST)
- Expense tracking
- Budget variance analysis

#### Access Rights:
✅ Full access to financial modules  
✅ Create and manage invoices  
✅ Record payments  
✅ View all project costs  
✅ Generate financial reports  
✅ Vendor payment management  
✅ Client payment tracking  
✅ Tax reports  
❌ Cannot create projects  
❌ Cannot delete invoices (only void)  
❌ Cannot approve quotations  

#### Dashboard Widgets:
- Total receivables
- Total payables
- Cash flow summary
- Overdue invoices
- Pending payments to vendors
- Monthly revenue chart
- Expense breakdown
- Tax liability

---

## 🎯 Sub-Roles

### 7️⃣ SITE ENGINEER
**Level**: Technical Support  
**Reports To**: Site Coordinator / Project Manager

#### Responsibilities:
- Technical supervision
- Quality testing
- Measurement and survey
- Technical documentation
- Drawing compliance checking
- Material testing coordination
- Technical problem solving

#### Access Rights:
✅ View project technical details  
✅ Upload technical documents  
✅ Update quality check reports  
✅ Add technical notes  
✅ View drawings and specifications  
❌ Cannot edit project details  
❌ Cannot view financials  
❌ Cannot manage vendors  

---

### 8️⃣ SITE SUPERVISOR
**Level**: Field Supervision  
**Reports To**: Site Coordinator

#### Responsibilities:
- Direct labor supervision
- Daily work allocation
- Material receipt verification
- Attendance tracking
- Safety enforcement
- Basic reporting

#### Access Rights:
✅ View assigned tasks  
✅ Update task progress  
✅ Mark attendance  
✅ Upload site photos  
✅ Add daily notes  
❌ Cannot create tasks  
❌ Cannot view financials  
❌ Cannot access documents  

---

### 9️⃣ PURCHASE OFFICER / PROCUREMENT OFFICER
**Level**: Procurement Specialist  
**Reports To**: Admin Manager

#### Responsibilities:
- Vendor identification and onboarding
- Rate negotiation
- Purchase order creation
- Material procurement
- Vendor performance tracking
- Rate comparison
- Quality checking of materials

#### Access Rights:
✅ Full vendor management  
✅ Create purchase orders  
✅ Compare vendor rates  
✅ Update material prices  
✅ Track vendor performance  
✅ View material estimations  
❌ Cannot approve high-value orders  
❌ Cannot access project financials  
❌ Cannot create projects  

---

### 🔟 ACCOUNTS EXECUTIVE
**Level**: Financial Support  
**Reports To**: Accounts Manager

#### Responsibilities:
- Invoice data entry
- Payment recording
- Bill verification
- Vendor payment coordination
- Bank reconciliation support
- Document filing

#### Access Rights:
✅ Create invoices (requires approval)  
✅ Record payments  
✅ View invoices  
✅ Upload bills  
❌ Cannot approve invoices  
❌ Cannot view all projects  
❌ Cannot generate financial reports  

---

### 1️⃣1️⃣ ESTIMATION ENGINEER
**Level**: Technical Specialist  
**Reports To**: Project Manager / Admin Manager

#### Responsibilities:
- Material quantity estimation
- Cost calculation
- BOQ preparation
- Rate analysis
- Quotation support
- Estimation accuracy review

#### Access Rights:
✅ Create material estimations  
✅ Use AI estimation tools  
✅ Access rate lists  
✅ View vendor rates  
✅ Create BOQ  
✅ Export estimation reports  
❌ Cannot approve quotations  
❌ Cannot edit vendor rates  
❌ Cannot view project P&L  

---

### 1️⃣2️⃣ SALES / BUSINESS DEVELOPMENT EXECUTIVE
**Level**: Sales & Marketing  
**Reports To**: Director / Admin Manager

#### Responsibilities:
- Lead generation
- Client meetings
- Requirement gathering
- Quotation coordination
- Follow-ups
- Lead conversion
- Client onboarding

#### Access Rights:
✅ Full lead management  
✅ Create and update leads  
✅ Convert leads to clients  
✅ View quotations  
✅ Client communication logs  
✅ Sales reports  
❌ Cannot create quotations  
❌ Cannot view project costs  
❌ Cannot access other modules  

---

### 1️⃣3️⃣ DOCUMENT CONTROLLER
**Level**: Administrative Support  
**Reports To**: Admin Manager

#### Responsibilities:
- Document collection and filing
- Document distribution
- Version control
- Compliance document tracking
- Approval document follow-ups
- Digital archiving

#### Access Rights:
✅ Upload all document types  
✅ Categorize documents  
✅ View all project documents  
✅ Download documents  
✅ Track document expiry  
❌ Cannot delete documents (only archive)  
❌ Cannot access financials  
❌ Cannot edit project details  

---

### 1️⃣4️⃣ VIEWER / CLIENT (External)
**Level**: Read-only External Access  
**Purpose**: Client portal access

#### Responsibilities:
- View assigned project progress
- View documents shared with them
- View quotations and invoices
- Submit feedback/queries

#### Access Rights:
✅ View assigned project status  
✅ View shared documents  
✅ View quotations sent to them  
✅ View invoices  
✅ Download reports  
❌ Cannot edit anything  
❌ Cannot view costs (only quotation amounts)  
❌ Cannot access other projects  

---

## 🔐 Permission Matrix

| Feature/Module | Admin | Director | Admin Mgr | Project Mgr | Site Coord | Accounts | Purchase | Sales | Document | Viewer |
|----------------|-------|----------|-----------|-------------|------------|----------|----------|-------|----------|--------|
| **USERS** |
| Create Users | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Edit Users | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Delete Users | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View All Users | ✅ | 👁️ | 👁️ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **CLIENTS** |
| Create Clients | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Edit Clients | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | 📝 | ❌ | ❌ |
| Delete Clients | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View All Clients | ✅ | ✅ | ✅ | 👁️ | ❌ | 👁️ | ❌ | ✅ | ❌ | ❌ |
| **PROJECTS** |
| Create Projects | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Edit Projects | ✅ | ✅ | ✅ | 📝 | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Delete Projects | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View All Projects | ✅ | ✅ | ✅ | 📋 | 📋 | ✅ | 👁️ | 👁️ | ✅ | 📋 |
| **TASKS** |
| Create Tasks | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Edit Tasks | ✅ | ✅ | ✅ | ✅ | 📝 | ❌ | ❌ | ❌ | ❌ | ❌ |
| Delete Tasks | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Update Task Status | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View Tasks | ✅ | ✅ | ✅ | ✅ | 📋 | ❌ | ❌ | ❌ | ❌ | ❌ |
| **VENDORS** |
| Create Vendors | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Edit Vendors | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Delete Vendors | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View All Vendors | ✅ | ✅ | ✅ | 👁️ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Rate Management | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **ESTIMATIONS** |
| Create Estimations | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | 👁️ | ❌ | ❌ | ❌ |
| Edit Estimations | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Delete Estimations | ✅ | ✅ | ✅ | 📝 | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Use AI Estimation | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View Costs | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | 👁️ | ❌ | ❌ | ❌ |
| **QUOTATIONS** |
| Create Quotations | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Edit Quotations | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Approve <50L | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Approve >50L | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Send to Client | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| View Quotations | ✅ | ✅ | ✅ | 👁️ | ❌ | 👁️ | ❌ | ✅ | ❌ | 📋 |
| **INVOICES** |
| Create Invoices | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Edit Invoices | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Delete Invoices | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Record Payments | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| View All Invoices | ✅ | ✅ | ✅ | 📋 | ❌ | ✅ | ❌ | ❌ | ❌ | 📋 |
| **DOCUMENTS** |
| Upload Documents | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ |
| Delete Documents | ✅ | ✅ | ✅ | 📝 | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| View Documents | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 👁️ | ✅ | 📋 |
| Download Documents | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 👁️ | ✅ | 📋 |
| **LEADS** |
| Create Leads | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Edit Leads | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Delete Leads | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | 📝 | ❌ | ❌ |
| Convert Leads | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| View All Leads | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **REPORTS** |
| Dashboard Access | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | 📋 |
| Financial Reports | ✅ | ✅ | ✅ | 📋 | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Project Reports | ✅ | ✅ | ✅ | ✅ | 👁️ | ✅ | 👁️ | 👁️ | ❌ | 📋 |
| Vendor Reports | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Export Reports | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ |
| AI Insights | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **SYSTEM** |
| System Settings | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Backup/Restore | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Audit Logs | ✅ | 👁️ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| API Management | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

**Legend:**
- ✅ = Full Access (Create, Read, Update, Delete)
- 📝 = Own Records Only
- 📋 = Assigned/Related Records Only
- 👁️ = View Only
- ❌ = No Access

---

## 🎯 Role-Based Access Control (RBAC) Implementation

### Backend Middleware Example

```javascript
// middleware/roleMiddleware.js

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: 'Access denied. Insufficient permissions.' 
      });
    }

    next();
  };
};

// Permission-based authorization
const can = (permission) => {
  return (req, res, next) => {
    const userPermissions = getRolePermissions(req.user.role);
    
    if (!userPermissions.includes(permission)) {
      return res.status(403).json({ 
        message: `Permission denied: ${permission}` 
      });
    }

    next();
  };
};

// Check project ownership
const canAccessProject = async (req, res, next) => {
  const { id } = req.params;
  const { role, _id: userId } = req.user;

  const project = await Project.findById(id);

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  // Admin and Director can access all
  if (['admin', 'director', 'admin_manager'].includes(role)) {
    return next();
  }

  // Project Manager can access assigned projects
  if (role === 'project_manager') {
    if (!project.assignedManagers.includes(userId)) {
      return res.status(403).json({ 
        message: 'You can only access assigned projects' 
      });
    }
    return next();
  }

  // Site Coordinator can access assigned projects
  if (role === 'site_coordinator') {
    if (project.assignedCoordinator.toString() !== userId.toString()) {
      return res.status(403).json({ 
        message: 'You can only access your assigned project' 
      });
    }
    return next();
  }

  return res.status(403).json({ message: 'Access denied' });
};

module.exports = { authorize, can, canAccessProject };
```

### Route Protection Examples

```javascript
// routes/projectRoutes.js
const { authorize, canAccessProject } = require('../middleware/roleMiddleware');

// Only admin, director, admin_manager can create projects
router.post('/', 
  auth, 
  authorize('admin', 'director', 'admin_manager'), 
  createProject
);

// Project managers and above can view
router.get('/:id', 
  auth, 
  canAccessProject, 
  getProject
);

// Only admin can delete
router.delete('/:id', 
  auth, 
  authorize('admin'), 
  deleteProject
);
```

---

## 📊 Use Cases by Role

### SYSTEM ADMIN - Day in the Life

**Morning (9:00 AM)**
1. Check system health dashboard
2. Review overnight API usage
3. Check error logs
4. Review new user registration requests

**Mid-Day (12:00 PM)**
1. Create new user accounts for 2 site coordinators
2. Assign roles and permissions
3. Configure OpenAI API rate limits
4. Update system backup settings

**Evening (5:00 PM)**
1. Generate monthly system usage report
2. Review security alerts
3. Plan database optimization

---

### DIRECTOR - Day in the Life

**Morning (9:00 AM)**
1. Review dashboard: 15 active projects, ₹2.5 Cr monthly revenue
2. Check pending quotations requiring approval
3. Review AI insights: "Project ABC showing 15% cost overrun"

**Mid-Day (12:00 PM)**
1. Meeting with high-value client
2. Approve quotation for ₹75 lakhs residential project
3. Review vendor performance report
4. Check cash flow status

**Evening (5:00 PM)**
1. Review project status reports
2. Approve vendor contract for steel supplier
3. Check pending payments to vendors

---

### PROJECT MANAGER - Day in the Life

**Morning (8:00 AM)**
1. Check assigned project dashboard
2. Review yesterday's progress
3. Check milestone deadlines
4. Review budget vs actual cost

**Mid-Day (11:00 AM)**
1. Create tasks for site coordinator
2. Update milestone: "Foundation Complete" ✅
3. Upload structural drawings
4. Check material estimation for next phase

**Afternoon (3:00 PM)**
1. Site visit - verify work quality
2. Update task status based on ground reality
3. Create material request for next week
4. Generate weekly progress report for client

**Evening (6:00 PM)**
1. Review tomorrow's schedule
2. Add notes about site issues
3. Coordinate with purchase officer for material delivery

---

### SITE COORDINATOR - Day in the Life

**Morning (7:00 AM)**
1. Check today's tasks on mobile dashboard
2. Review material delivery schedule
3. Mark team attendance

**On Site (8:00 AM - 5:00 PM)**
1. Supervise foundation work
2. Update task status: "Excavation - In Progress"
3. Upload progress photos
4. Mark milestone progress: "PCC Work - 70% complete"
5. Create material request for tomorrow
6. Add site notes about concrete quality

**Evening (6:00 PM)**
1. Submit daily progress report
2. Update task completion status
3. Mark safety checklist

---

### ACCOUNTS MANAGER - Day in the Life

**Morning (9:00 AM)**
1. Check receivables dashboard: ₹45 lakhs pending
2. Review overdue invoices
3. Check today's payment collection schedule

**Mid-Day (12:00 PM)**
1. Create invoice for Project XYZ - ₹8 lakhs
2. Record payment received from Client ABC - ₹5 lakhs
3. Process vendor payment for cement supplier - ₹2 lakhs
4. Update GST filing data

**Afternoon (3:00 PM)**
1. Generate aging report for pending invoices
2. Send payment reminders to clients
3. Verify vendor bills
4. Reconcile bank statements

**Evening (5:30 PM)**
1. Generate daily cash flow report
2. Update payment status for 5 invoices
3. Prepare tomorrow's payment schedule

---

### PURCHASE OFFICER - Day in the Life

**Morning (9:00 AM)**
1. Review material requests from 3 projects
2. Check vendor rate list
3. Compare rates from 3 cement vendors

**Mid-Day (11:00 AM)**
1. Create purchase order for 500 cement bags
2. Negotiate with steel vendor - got 5% discount
3. Update vendor rate list
4. Coordinate delivery schedule

**Afternoon (2:00 PM)**
1. Follow up on yesterday's material delivery
2. Update vendor performance rating
3. Onboard new tiles vendor
4. Create rate comparison report

**Evening (5:00 PM)**
1. Review pending purchase orders
2. Update material availability status
3. Plan next week's procurement

---

### SALES EXECUTIVE - Day in the Life

**Morning (9:00 AM)**
1. Check new leads: 5 website enquiries
2. Call 10 pending leads for follow-up
3. Schedule client meeting for 2:00 PM

**Mid-Day (12:00 PM)**
1. Create new lead from referral
2. Add interaction notes for yesterday's calls
3. Request quotation from estimation team

**Afternoon (2:00 PM)**
1. Client meeting - collect requirements
2. Convert lead to client
3. Create project brief
4. Update lead status: "Interested - Under Negotiation"

**Evening (5:00 PM)**
1. Send quotation to prospect
2. Follow up with 3 clients via WhatsApp
3. Generate weekly sales report
4. Plan tomorrow's client visits

---

## 🔄 Role Assignment Workflow

### New Employee Onboarding

```
1. HR submits new employee request
   ↓
2. System Admin creates user account
   ↓
3. Select Role from dropdown
   ↓
4. System automatically assigns permissions based on role
   ↓
5. Assign to specific projects (if applicable)
   ↓
6. Send welcome email with credentials
   ↓
7. Employee logs in and changes password
   ↓
8. Dashboard loads based on role
```

### Role Change Workflow

```
1. Manager submits role change request
   ↓
2. Admin reviews request
   ↓
3. Admin updates user role
   ↓
4. System revokes old permissions
   ↓
5. System assigns new permissions
   ↓
6. User notified via email
   ↓
7. Next login shows new dashboard
```

---

## 🎨 Dashboard Customization by Role

### Admin Dashboard Layout
```
┌─────────────────────────────────────────────────────┐
│  Total Users: 45  │  Active: 42  │  Inactive: 3    │
├─────────────────────────────────────────────────────┤
│  System Health   │  API Usage    │  Storage        │
├─────────────────────────────────────────────────────┤
│  Recent Activities (All Users)                      │
├─────────────────────────────────────────────────────┤
│  Error Logs      │  Security Alerts                 │
└─────────────────────────────────────────────────────┘
```

### Director Dashboard Layout
```
┌─────────────────────────────────────────────────────┐
│  Revenue: ₹2.5Cr │ Active Projects: 15 │ Profit: 18%│
├─────────────────────────────────────────────────────┤
│  Monthly Revenue Trend Chart                        │
├─────────────────────────────────────────────────────┤
│  Pending Approvals (3)  │  Top Clients              │
├─────────────────────────────────────────────────────┤
│  Cash Flow Status       │  AI Insights              │
└─────────────────────────────────────────────────────┘
```

### Site Coordinator Dashboard Layout
```
┌─────────────────────────────────────────────────────┐
│  Today's Tasks (8)  │  Pending (3)  │ Completed (5) │
├─────────────────────────────────────────────────────┤
│  Current Project: Tower A                           │
├─────────────────────────────────────────────────────┤
│  Today's Task List                                  │
│  □ Excavation - Mark Complete                       │
│  □ PCC Work - Upload Photos                         │
├─────────────────────────────────────────────────────┤
│  Material Requests Status  │  Safety Checklist      │
└─────────────────────────────────────────────────────┘
```

---

## 🔒 Security Best Practices

### 1. Password Policies by Role
- **Admin**: Mandatory 2FA, 12+ character password
- **Director/Accounts**: 2FA recommended, 10+ characters
- **Others**: 8+ characters, special character required

### 2. Session Management
- **Admin**: 30 minutes idle timeout
- **Accounts**: 1 hour idle timeout
- **Site Coordinator**: 4 hours (field work consideration)
- **Viewer**: 15 minutes idle timeout

### 3. Audit Trail
All actions by privileged roles (Admin, Director, Accounts) are logged:
- User login/logout
- Data modifications
- Permission changes
- Export operations
- Deletion operations

### 4. Data Export Restrictions
- **Admin**: Can export all data
- **Director**: Can export business reports
- **Accounts**: Can export financial data
- **Others**: Limited to assigned project data

---

## 📱 Mobile App Role Considerations

### Roles with Mobile Access Priority:
1. ✅ **Site Coordinator** - Primary mobile user
2. ✅ **Site Supervisor** - Field updates
3. ✅ **Purchase Officer** - Vendor coordination on-the-go
4. ✅ **Project Manager** - Site visits
5. ✅ **Sales Executive** - Client meetings
6. ⚠️ **Director** - Dashboard viewing only
7. ⚠️ **Accounts** - Limited mobile features

### Mobile Features by Role:

**Site Coordinator Mobile App:**
- Task list and updates
- Photo upload
- Daily progress entry
- Attendance marking
- Material request creation
- Quick notes
- Emergency contact

**Project Manager Mobile App:**
- Project overview
- Milestone tracking
- Task assignment
- Budget alerts
- Document viewer
- Client communication log

---

## 🎓 Training Requirements by Role

### Admin
- System configuration
- User management
- Security protocols
- Backup procedures
- **Training Duration**: 2 days

### Director
- Dashboard interpretation
- Report analysis
- AI insights understanding
- Approval workflows
- **Training Duration**: 4 hours

### Admin Manager
- Project creation
- Vendor management
- Document handling
- Quotation creation
- **Training Duration**: 1 day

### Project Manager
- Task management
- Estimation tools
- Progress tracking
- Report generation
- **Training Duration**: 1 day

### Site Coordinator
- Mobile app usage
- Task updates
- Photo upload
- Basic reporting
- **Training Duration**: 2 hours

### Accounts
- Invoice creation
- Payment recording
- Financial reports
- GST compliance
- **Training Duration**: 1 day

### Others
- Role-specific features
- Basic navigation
- **Training Duration**: 1-2 hours

---

## 📈 Future Role Enhancements

### Planned Additions:
1. **Quality Control Officer**
   - Quality testing management
   - Compliance checking
   - Certification tracking

2. **Safety Officer**
   - Safety audit management
   - Incident reporting
   - Safety training tracking

3. **Legal Compliance Officer**
   - Document expiry alerts
   - Compliance tracking
   - Legal approval management

4. **HR Manager**
   - Employee management
   - Attendance tracking
   - Payroll integration

5. **Store Keeper**
   - Material stock management
   - Stock in/out tracking
   - Inventory reports

---

## ✅ Implementation Checklist

- [ ] Define role enums in User model
- [ ] Create permission matrix in backend
- [ ] Implement RBAC middleware
- [ ] Create route protection
- [ ] Build role-based UI components
- [ ] Implement dashboard customization
- [ ] Add role assignment interface
- [ ] Create role management page
- [ ] Implement audit logging
- [ ] Test all role permissions
- [ ] Document API access per role
- [ ] Create user training materials
- [ ] Set up role-based notifications

---

**This comprehensive role structure ensures:**
✅ Clear separation of duties  
✅ Data security and privacy  
✅ Efficient workflow management  
✅ Scalability for future roles  
✅ Compliance and audit trail  
✅ User-appropriate interfaces
