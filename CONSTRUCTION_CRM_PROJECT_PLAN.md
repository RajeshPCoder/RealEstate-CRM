# Construction Company CRM - Complete Project Plan
## MERN Stack Implementation Guide

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [System Architecture](#system-architecture)
4. [Database Schema Design](#database-schema-design)
5. [Development Phases](#development-phases)
6. [Feature Implementation Roadmap](#feature-implementation-roadmap)
7. [API Endpoints Structure](#api-endpoints-structure)
8. [Security & Best Practices](#security-best-practices)
9. [Deployment Strategy](#deployment-strategy)
10. [Testing Strategy](#testing-strategy)

---

## 🎯 Project Overview

### Business Purpose
A comprehensive CRM system for construction companies to manage the complete project lifecycle from land acquisition to post-construction maintenance, focusing on:
- Legal compliance and approvals
- Resource management
- Financial tracking
- Vendor and client relationships
- Material estimation and cost control

### Core Value Proposition
- **AI-Assisted Material Estimation**: Rule-based + LLM explanations
- **End-to-End Visibility**: From lead to handover
- **Cost Control**: Real-time budget vs actual tracking
- **Vendor Intelligence**: Performance-based recommendations

---

## 🎨 Unique Features (What Makes This NOT Just CRUD)

### 1️⃣ AI-Powered Smart Estimation Engine ⭐⭐⭐
**The BIGGEST Differentiator**

#### How It Works:
```javascript
INPUT:
- Built-up area: 2500 sq ft
- Floors: G+2
- Quality: Premium
- Location: Bangalore
- Soil type: Black cotton

AI ESTIMATION ENGINE DOES:

1. Rule-Based Calculation (Civil Engineering Standards)
   ├─ Foundation depth based on soil type
   ├─ Steel % for seismic zone (IS 1893)
   ├─ Cement bags per sq ft (IS 456)
   └─ Labor days calculation

2. Historical Data Analysis
   ├─ Analyze past 50 similar projects
   ├─ Find cost variance patterns
   └─ Suggest optimizations

3. AI Insights (GPT-4 powered)
   ├─ "Your steel estimate is 12% higher than market average"
   ├─ "Consider alternative supplier for 8% savings"
   └─ "Foundation cost reducible by using raft vs pile"

OUTPUT:
- Detailed BOQ with 85% accuracy
- Cost breakdown by phase
- Optimization suggestions
- Risk alerts
```

**Business Impact**: Saves 2-3 days of manual estimation work + ₹50K consultant fees per project

---

### 2️⃣ WhatsApp Integration for Field Updates ⭐⭐⭐
**Game Changer for Site Coordinators**

```
WHATSAPP BOT:
"Morning! 3 tasks pending for Tower A:
1. ✅ Mark PCC work complete
2. 📸 Send column photos
3. 📝 Update brick delivery status

Reply with task number to update"

USER: "1 done"
BOT: "✅ PCC marked complete. Great job!"

USER: *sends photo*
BOT: "📸 Photo uploaded to Project > Tower A > Gallery"
```

**Business Impact**: Real-time updates without app, zero training needed, 100% adoption rate

---

### 3️⃣ Vendor Performance Intelligence ⭐⭐
**Data-Driven Vendor Selection**

```
VENDOR SCORECARD:

Shri Sai Cement Suppliers
├─ Overall Rating: 4.2/5 ⭐⭐⭐⭐
├─ Delivery Punctuality: 87%
├─ Quality Rejection Rate: 2.3%
├─ Average Delay: 1.2 days
├─ Payment Terms: Net 30
└─ Historical Performance:
    ├─ Used in 12 projects
    ├─ Total value: ₹45 lakhs
    └─ Cost: 5% below market average

AI RECOMMENDATION:
"⚠️ This vendor has 30% delay rate in monsoon.
Consider backup vendor for June-Sept orders."

COMPARATIVE ANALYSIS:
✅ Vendor A: ₹410/bag, 2-day delivery (Recommended)
⚠️ Vendor B: ₹405/bag, 5-day delivery
❌ Vendor C: ₹415/bag, delayed 3 times
```

**Business Impact**: Reduces project delays by 15-20%, prevents ₹2-5 lakhs losses per project

---

### 4️⃣ Real-Time Budget Tracking with Predictive Alerts ⭐⭐
**Financial Intelligence**

```
PROJECT FINANCIAL HEALTH:

Tower A - Residential (G+4)
├─ Budget: ₹2.5 Cr
├─ Spent: ₹1.8 Cr (72%)
├─ Progress: 65%
└─ Health: ⚠️ OVERRUN RISK

PHASE BREAKDOWN:
✅ Foundation: 95% spent, 100% complete (GOOD)
⚠️ Superstructure: 85% spent, 65% complete (REVIEW)
❌ MEP: 40% spent, 15% complete (DELAYED)

AI ALERT:
"🚨 Superstructure costs trending 12% above budget.
Root cause: Steel price increased by ₹8/kg.
Action: Renegotiate OR adjust finishing budget."

CASH FLOW FORECAST:
"Based on burn rate, need ₹45L in 30 days.
Overdue: Client ABC (₹22L) - CRITICAL"
```

**Business Impact**: Prevents 5-10% budget overruns, enables proactive decision-making

---

### 5️⃣ Client Portal with Live Progress Feed ⭐⭐
**Transparency & Trust Building**

```
CLIENT VIEW:

MY PROJECT - Villa Construction

PROGRESS: 68% ━━━━━━━━━━━━━━━━░░░

TIMELINE:
✅ Foundation (Mar 15)
✅ Columns & Beams (Apr 20)
🔄 Slab Casting (75% - In Progress)
⏳ Brickwork (Starts May 10)
⏳ Plastering (Starts May 25)

LIVE FEED:
📸 Today 2:30 PM - First floor slab casted
📸 Yesterday - Electrical conduit complete
✅ Apr 28 - Milestone: Structure 70% done

FINANCIALS:
Quotation: ₹65L | Paid: ₹45L | Pending: ₹20L
```

**Business Impact**: Reduces client calls by 70%, builds trust, improves satisfaction

---

### 6️⃣ Smart Document Expiry & Compliance Management ⭐
**Automated Legal Compliance**

```
COMPLIANCE DASHBOARD:

⚠️ ACTION REQUIRED:
├─ Labour License expiring in 12 days
├─ Fire NOC pending (Project XYZ)
└─ Insurance renewal overdue (Tower A)

📅 UPCOMING (60 days):
├─ RERA Registration renewal
├─ GST Filing Due (15 days)
└─ Environmental Clearance Review

AUTO ALERTS:
✉️ Email (30 days before)
📱 SMS (15 days before)
🚨 System block if critical doc expired
```

**Business Impact**: Prevents legal issues, avoids ₹50K-2L/day stoppage losses

---

### 7️⃣ Material Wastage Analytics ⭐⭐
**Cost Optimization**

```
WASTAGE REPORT - Cement:

Estimated: 450 bags
Actual: 487 bags
Wastage: 37 bags (8.2%)
Cost Impact: ₹15,540

ROOT CAUSES (AI Identified):
1. Poor storage (10 bags rain-damaged)
2. Over-mixing (15 bags extra)
3. Rework in foundation (12 bags)

RECOMMENDATIONS:
✅ Install covered shed (₹25K investment)
✅ Train mixer operator
✅ Improve QC in foundation

SAVINGS POTENTIAL: ₹45K/project
```

**Business Impact**: Saves ₹1-2 lakhs per mid-size project on material optimization

---

### 8️⃣ Mobile-First PWA with Offline Support ⭐⭐⭐
**Field-Ready Application**

**Features:**
- Works without internet (syncs when connected)
- Voice-to-text task updates
- GPS-tagged photos (auto-location)
- One-tap attendance marking
- Barcode scan for material tracking
- Weather-based alerts
- Emergency contact quick dial

**Business Impact**: 30% productivity increase for field staff, real-time updates

---

### 9️⃣ Labor & Workforce Cost Tracking ⭐⭐
**Project Cost Management (Not HR/Payroll)**

```
WORKFORCE MANAGEMENT:

Employee: Ramesh Kumar
├─ Role: Mason
├─ Type: Daily Wage
├─ Rate: ₹700/day
└─ Active Projects: Tower A, Villa B

ATTENDANCE LOG - Project Tower A:

Date: Feb 9, 2026
├─ Masons: 8 workers × 8 hours = 64 hours
├─ Helpers: 12 workers × 8 hours = 96 hours
├─ Electricians: 3 workers × 6 hours = 18 hours
└─ Daily Labor Cost: ₹18,400

LABOR COST TRACKING:

Project Tower A - Foundation Phase
├─ Estimated Labor Budget: ₹5,00,000
├─ Actual Labor Cost: ₹6,10,000
├─ Variance: ₹1,10,000 (22% overrun)
└─ Status: ⚠️ OVERRUN

BREAKDOWN BY ROLE:
├─ Masons: ₹2,80,000 (budgeted: ₹2,50,000) ⚠️
├─ Helpers: ₹1,90,000 (budgeted: ₹1,80,000) ✅
├─ Electricians: ₹1,40,000 (budgeted: ₹70,000) ❌ HIGH

AI INSIGHTS:
"⚠️ Labor cost overruns in Foundation phase mainly due to:
1. Extended working hours (overtime)
2. Additional electrician days (design changes)
3. Weekend work (₹45K premium pay)

Recommendation: Review electrical layout to avoid
rework in superstructure phase."

COST TREND ANALYSIS:
Week 1: ₹95K
Week 2: ₹1,12K ⚠️ (+18%)
Week 3: ₹1,28K ⚠️ (+14%)
Week 4: ₹1,35K ⚠️ (+5%)

Predicted Total: ₹7,20,000 (44% over budget)
Action Required: Optimize team size or extend timeline
```

**Why This Matters:**
- Labor = 30-40% of construction costs
- Manual attendance tracking = errors, disputes
- No visibility into labor cost trends
- Overruns discovered only at project end

**What This Feature Does:**
1. **Workforce Records** (not HR database):
   - Basic employee info (name, role, rate)
   - Project assignments
   - Active/Inactive status

2. **Project-wise Attendance**:
   - Daily work log per project
   - Hours worked tracking
   - Marked by Site Coordinator

3. **Automatic Cost Calculation**:
   - Daily labor cost per project
   - Weekly/Monthly aggregation
   - Role-wise breakdown

4. **Budget vs Actual Tracking**:
   - Estimated labor budget per phase
   - Real-time variance alerts
   - Overrun flags

5. **AI-Powered Insights**:
   - "Which project has highest labor cost?"
   - "Is labor trending above budget?"
   - "Which role causes most overruns?"
   - Root cause identification

**Business Impact**: 
- Prevents 15-20% labor cost overruns
- Early detection of budget issues
- Optimizes team size per phase
- Eliminates attendance disputes
- Saves ₹1-2 lakhs per mid-size project

**NOT Included** (to keep it safe):
- ❌ Salary processing
- ❌ Tax deductions (PF, ESI)
- ❌ Payslips generation
- ❌ Leave management
- ❌ HR compliance

**What IS Included** (project cost only):
- ✅ Project-wise attendance
- ✅ Labor cost calculation
- ✅ Budget tracking
- ✅ Cost analytics
- ✅ Variance alerts

---

## 🔄 Construction Lifecycle Mapping

**How CRM Modules Map to Real Construction Lifecycle:**

```
┌─────────────────────────────────────────────────────────────┐
│ CONSTRUCTION LIFECYCLE          │  CRM MODULES              │
├─────────────────────────────────────────────────────────────┤
│ 1. PRE-PROJECT STAGE            │                           │
│    - Land & Legal               │  → Document Management    │
│    - Feasibility Study          │  → Lead Management        │
│                                 │  → AI Estimation Engine   │
├─────────────────────────────────────────────────────────────┤
│ 2. PLANNING & DESIGN            │                           │
│    - Architectural Plans        │  → Project Creation       │
│    - Structural Design          │  → Document Upload        │
│    - MEP Planning               │  → Milestone Planning     │
├─────────────────────────────────────────────────────────────┤
│ 3. APPROVALS & COMPLIANCE       │                           │
│    - Building Plan Approval     │  → Compliance Tracker     │
│    - Fire NOC                   │  → Document Expiry Alerts │
│    - RERA Registration          │  → Approval Workflow      │
├─────────────────────────────────────────────────────────────┤
│ 4. RESOURCE MOBILIZATION        │                           │
│    - Human Resources            │  → User Management        │
│    - Materials                  │  → Vendor Management      │
│    - Machinery                  │  → Material Estimation    │
├─────────────────────────────────────────────────────────────┤
│ 5. CONSTRUCTION EXECUTION       │                           │
│    - Site Preparation           │  → Task Management        │
│    - Foundation Work            │  → Progress Tracking      │
│    - Superstructure             │  → WhatsApp Integration   │
│    - Services & Finishing       │  → Mobile Field App       │
├─────────────────────────────────────────────────────────────┤
│ 6. QUALITY & COST CONTROL       │                           │
│    - Material Testing           │  → Wastage Analytics      │
│    - Safety Compliance          │  → Budget Tracking        │
│    - BOQ vs Actual              │  → AI Cost Alerts         │
│    - Labor Cost Tracking        │  → Workforce Management   │
├─────────────────────────────────────────────────────────────┤
│ 7. INSPECTIONS & CERTIFICATION  │                           │
│    - Structural Stability       │  → Checklist Management   │
│    - Fire Safety Approval       │  → Document Repository    │
│    - Electrical Clearance       │  → Approval Tracking      │
├─────────────────────────────────────────────────────────────┤
│ 8. PROJECT COMPLETION           │                           │
│    - Snag List                  │  → Task Management        │
│    - Documentation              │  → Document Generation    │
│    - Handover                   │  → Client Portal          │
├─────────────────────────────────────────────────────────────┤
│ 9. POST-CONSTRUCTION            │                           │
│    - Defect Liability           │  → Warranty Tracking      │
│    - Maintenance                │  → Support Tickets        │
│    - Final Audit                │  → Financial Reports      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

### Frontend
- **React.js** (v18+)
  - React Router v6 (Navigation)
  - Redux Toolkit (State Management)
  - React Query / TanStack Query (Server State)
  - Formik + Yup (Form Handling & Validation)
  
- **UI Framework**:
  - Material-UI (MUI) v5 or Ant Design
  - Chart.js / Recharts (Data Visualization)
  - React-PDF (Document Generation)
  
- **Additional Libraries**:
  - Axios (HTTP Client)
  - date-fns / Day.js (Date Handling)
  - React-Toastify (Notifications)

### Backend
- **Node.js** (v18+)
- **Express.js** (v4+)
  
- **Authentication & Security**:
  - JWT (jsonwebtoken)
  - bcrypt.js (Password Hashing)
  - express-validator (Input Validation)
  - helmet (Security Headers)
  - cors (Cross-Origin)
  - express-rate-limit (Rate Limiting)

- **File Handling**:
  - Multer (File Upload)
  - Cloudinary / AWS S3 (File Storage)

- **Additional Packages**:
  - dotenv (Environment Variables)
  - morgan (HTTP Logger)
  - compression (Response Compression)

### Database
- **MongoDB** (Atlas or Self-Hosted)
- **Mongoose** (ODM - Object Data Modeling)
  - Schema validation
  - Middleware hooks
  - Population (joins)
  - Virtuals

### AI/ML Integration (Lightweight)
- **OpenAI API** (GPT-4 or GPT-3.5)
  - Material estimation explanations
  - Anomaly detection insights
  - Natural language query processing
  
- **Rule Engine**:
  - Custom JavaScript functions for civil engineering calculations
  - Based on IS codes and industry standards

### DevOps & Tools
- **Version Control**: Git + GitHub/GitLab
- **API Testing**: Postman / Thunder Client
- **Code Quality**: ESLint + Prettier
- **Environment**: Development, Staging, Production

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Admin      │  │   Director   │  │ Site Coord   │      │
│  │   Dashboard  │  │   Dashboard  │  │   Dashboard  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                    React.js App                              │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTPS/REST API
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Express.js Server                       │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐ │   │
│  │  │   Auth   │ │ Business │ │   File   │ │  AI    │ │   │
│  │  │Middleware│ │  Logic   │ │  Upload  │ │ Helper │ │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                     DATA LAYER                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   MongoDB    │  │  Cloudinary  │  │  OpenAI API  │      │
│  │   Database   │  │ File Storage │  │   (GPT-4)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### Folder Structure (MERN)

```
construction-crm/
│
├── client/                         # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/            # Reusable UI components
│   │   │   ├── common/            # Buttons, Cards, Modals
│   │   │   ├── forms/             # Form components
│   │   │   ├── charts/            # Chart components
│   │   │   └── layout/            # Header, Sidebar, Footer
│   │   │
│   │   ├── pages/                 # Page components
│   │   │   ├── Dashboard/
│   │   │   ├── Projects/
│   │   │   ├── Clients/
│   │   │   ├── Vendors/
│   │   │   ├── Estimations/
│   │   │   ├── Invoices/
│   │   │   └── Reports/
│   │   │
│   │   ├── services/              # API calls
│   │   │   ├── api.js             # Axios instance
│   │   │   ├── authService.js
│   │   │   ├── projectService.js
│   │   │   └── ...
│   │   │
│   │   ├── store/                 # Redux store
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js
│   │   │   │   ├── projectSlice.js
│   │   │   │   └── ...
│   │   │   └── store.js
│   │   │
│   │   ├── utils/                 # Helper functions
│   │   │   ├── constants.js
│   │   │   ├── validators.js
│   │   │   └── formatters.js
│   │   │
│   │   ├── hooks/                 # Custom React hooks
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── server/                         # Node.js Backend
│   ├── config/
│   │   ├── db.js                  # MongoDB connection
│   │   ├── cloudinary.js          # File storage config
│   │   └── aiConfig.js            # OpenAI config
│   │
│   ├── models/                    # Mongoose schemas
│   │   ├── User.js
│   │   ├── Client.js
│   │   ├── Contact.js
│   │   ├── Project.js
│   │   ├── Task.js
│   │   ├── Vendor.js
│   │   ├── Estimation.js
│   │   ├── Invoice.js
│   │   ├── Document.js
│   │   └── Lead.js
│   │
│   ├── routes/                    # API routes
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── clientRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── vendorRoutes.js
│   │   ├── estimationRoutes.js
│   │   ├── invoiceRoutes.js
│   │   └── reportRoutes.js
│   │
│   ├── controllers/               # Business logic
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── estimationController.js
│   │   └── ...
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification
│   │   ├── roleMiddleware.js      # Role-based access
│   │   ├── errorHandler.js        # Global error handler
│   │   └── uploadMiddleware.js    # File upload handler
│   │
│   ├── utils/
│   │   ├── estimationEngine.js    # Material calculation rules
│   │   ├── aiHelper.js            # OpenAI integration
│   │   ├── pdfGenerator.js        # Quotation PDF
│   │   └── validators.js
│   │
│   ├── server.js                  # Entry point
│   ├── .env                       # Environment variables
│   └── package.json
│
└── README.md
```

---

## 🗄️ Database Schema Design

### 1. User Schema
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed),
  phone: String,
  role: {
    type: String,
    enum: ['admin', 'director', 'site_coordinator'],
    default: 'site_coordinator'
  },
  assignedProjects: [{ type: ObjectId, ref: 'Project' }],
  accountStatus: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  profileImage: String,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Client Schema
```javascript
{
  _id: ObjectId,
  companyName: String (required),
  clientType: {
    type: String,
    enum: ['developer', 'owner', 'architect', 'contractor'],
    required: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String
  },
  gstNumber: String,
  panNumber: String,
  website: String,
  notes: String,
  createdBy: { type: ObjectId, ref: 'User' },
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Contact Schema (Sub-document under Client)
```javascript
{
  _id: ObjectId,
  clientId: { type: ObjectId, ref: 'Client', required: true },
  name: String (required),
  designation: String,
  role: String, // Director, Coordinator, Engineer
  phone: String (required),
  email: String,
  isPrimary: { type: Boolean, default: false },
  preferredContact: {
    type: String,
    enum: ['phone', 'email', 'whatsapp']
  },
  createdAt: Date,
  updatedAt: Date
}
```

### 4. Project Schema
```javascript
{
  _id: ObjectId,
  projectName: String (required),
  projectCode: String (unique, auto-generated), // e.g., PRJ-2026-001
  clientId: { type: ObjectId, ref: 'Client', required: true },
  
  // Location
  location: {
    address: String,
    city: String,
    state: String,
    latitude: Number,
    longitude: Number
  },
  
  // Project Details
  projectType: {
    type: String,
    enum: ['residential', 'commercial', 'industrial', 'mixed'],
    required: true
  },
  builtUpArea: { type: Number, required: true }, // sq ft
  numberOfFloors: Number,
  numberOfUnits: Number,
  
  // Dates
  startDate: Date,
  expectedEndDate: Date,
  actualEndDate: Date,
  
  // Financial
  totalBudget: Number,
  actualCost: Number,
  
  // Status
  status: {
    type: String,
    enum: ['planning', 'active', 'on_hold', 'completed', 'cancelled'],
    default: 'planning'
  },
  
  // Approvals
  approvals: {
    buildingPlan: { approved: Boolean, date: Date, documentUrl: String },
    environmental: { approved: Boolean, date: Date, documentUrl: String },
    fireNOC: { approved: Boolean, date: Date, documentUrl: String },
    reraRegistration: { approved: Boolean, date: Date, documentUrl: String }
  },
  
  // Assignments
  assignedCoordinator: { type: ObjectId, ref: 'User' },
  
  // Metadata
  notes: String,
  tags: [String],
  createdBy: { type: ObjectId, ref: 'User' },
  createdAt: Date,
  updatedAt: Date
}
```

### 5. Task Schema
```javascript
{
  _id: ObjectId,
  projectId: { type: ObjectId, ref: 'Project', required: true },
  taskName: String (required),
  description: String,
  
  // Assignment
  assignedTo: { type: ObjectId, ref: 'User' },
  
  // Timeline
  startDate: Date,
  dueDate: Date,
  completedDate: Date,
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed', 'blocked'],
    default: 'pending'
  },
  
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  
  // Dependencies
  dependencies: [{ type: ObjectId, ref: 'Task' }],
  
  // Attachments
  attachments: [String],
  
  // Comments
  comments: [{
    userId: { type: ObjectId, ref: 'User' },
    comment: String,
    createdAt: Date
  }],
  
  createdAt: Date,
  updatedAt: Date
}
```

### 6. Milestone Schema
```javascript
{
  _id: ObjectId,
  projectId: { type: ObjectId, ref: 'Project', required: true },
  milestoneName: String (required),
  
  // Examples: Foundation Complete, Structure Complete, Finishing Complete
  phase: {
    type: String,
    enum: [
      'site_preparation',
      'foundation',
      'superstructure',
      'services_installation',
      'finishing',
      'handover'
    ]
  },
  
  plannedDate: Date,
  actualDate: Date,
  
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed', 'delayed'],
    default: 'pending'
  },
  
  paymentPercentage: Number, // % of total payment on milestone completion
  
  createdAt: Date,
  updatedAt: Date
}
```

### 7. Vendor Schema
```javascript
{
  _id: ObjectId,
  vendorName: String (required),
  vendorCode: String (unique, auto-generated), // e.g., VEN-001
  
  // Contact
  contactPerson: String,
  phone: String (required),
  email: String,
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String
  },
  
  // Business Details
  gstNumber: String,
  panNumber: String,
  
  // Type
  vendorType: {
    type: String,
    enum: ['cement', 'steel', 'bricks', 'sand', 'tiles', 'electrical', 'plumbing', 'labour', 'other'],
    required: true
  },
  
  // Rate List (flexible structure)
  rateList: [{
    item: String,
    unit: String, // bag, kg, ton, sqft
    rate: Number,
    effectiveFrom: Date
  }],
  
  // Projects Supplied
  projectsSupplied: [{ type: ObjectId, ref: 'Project' }],
  
  // Financial
  outstandingAmount: { type: Number, default: 0 },
  totalBusiness: Number,
  
  // Performance
  performanceRating: { type: Number, min: 1, max: 5 },
  onTimeDeliveryRate: Number, // percentage
  
  // Status
  status: {
    type: String,
    enum: ['active', 'inactive', 'blacklisted'],
    default: 'active'
  },
  
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 8. Material Estimation Schema
```javascript
{
  _id: ObjectId,
  projectId: { type: ObjectId, ref: 'Project', required: true },
  estimationNumber: String (unique, auto-generated), // EST-2026-001
  
  // Input Parameters
  inputs: {
    builtUpArea: Number,
    numberOfFloors: Number,
    constructionType: {
      type: String,
      enum: ['standard', 'premium', 'luxury']
    },
    foundationType: String,
    wallType: String,
    finishingQuality: String
  },
  
  // Material Breakdown
  materials: [{
    category: String, // Cement, Steel, Bricks, etc.
    item: String,
    quantity: Number,
    unit: String,
    ratePerUnit: Number,
    totalCost: Number,
    vendor: { type: ObjectId, ref: 'Vendor' }
  }],
  
  // Labor Breakdown
  labor: [{
    category: String, // Mason, Electrician, Plumber
    manDays: Number,
    ratePerDay: Number,
    totalCost: Number
  }],
  
  // Cost Summary
  costSummary: {
    materialCost: Number,
    laborCost: Number,
    overheads: Number, // %
    contingency: Number, // %
    totalCost: Number
  },
  
  // AI Insights
  aiInsights: {
    explanation: String,
    suggestions: [String],
    anomalies: [String],
    generatedAt: Date
  },
  
  // Status
  status: {
    type: String,
    enum: ['draft', 'finalized', 'approved'],
    default: 'draft'
  },
  
  version: { type: Number, default: 1 },
  createdBy: { type: ObjectId, ref: 'User' },
  createdAt: Date,
  updatedAt: Date
}
```

### 9. Quotation Schema
```javascript
{
  _id: ObjectId,
  quotationNumber: String (unique, auto-generated), // QUO-2026-001
  projectId: { type: ObjectId, ref: 'Project', required: true },
  clientId: { type: ObjectId, ref: 'Client', required: true },
  estimationId: { type: ObjectId, ref: 'Estimation' },
  
  // Quote Details
  validUntil: Date,
  paymentTerms: String,
  
  // Line Items
  items: [{
    description: String,
    quantity: Number,
    unit: String,
    rate: Number,
    amount: Number
  }],
  
  // Financial
  subtotal: Number,
  taxRate: Number, // GST %
  taxAmount: Number,
  totalAmount: Number,
  profitMargin: Number, // %
  
  // Status
  status: {
    type: String,
    enum: ['draft', 'sent', 'approved', 'rejected', 'expired'],
    default: 'draft'
  },
  
  // PDF
  pdfUrl: String,
  
  // Approval
  approvedBy: { type: ObjectId, ref: 'User' },
  approvedDate: Date,
  
  notes: String,
  version: { type: Number, default: 1 },
  createdBy: { type: ObjectId, ref: 'User' },
  createdAt: Date,
  updatedAt: Date
}
```

### 10. Invoice Schema
```javascript
{
  _id: ObjectId,
  invoiceNumber: String (unique, auto-generated), // INV-2026-001
  invoiceType: {
    type: String,
    enum: ['purchase', 'sales'], // purchase from vendor, sales to client
    required: true
  },
  
  // Parties
  projectId: { type: ObjectId, ref: 'Project' },
  vendorId: { type: ObjectId, ref: 'Vendor' }, // for purchase
  clientId: { type: ObjectId, ref: 'Client' }, // for sales
  
  // Invoice Details
  invoiceDate: Date (required),
  dueDate: Date,
  
  // Line Items
  items: [{
    description: String,
    quantity: Number,
    unit: String,
    rate: Number,
    amount: Number
  }],
  
  // Financial
  subtotal: Number,
  taxRate: Number,
  taxAmount: Number,
  totalAmount: Number,
  paidAmount: { type: Number, default: 0 },
  pendingAmount: Number,
  
  // Payment
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'partial', 'paid', 'overdue'],
    default: 'unpaid'
  },
  
  payments: [{
    amount: Number,
    paymentDate: Date,
    paymentMode: String, // Cash, Cheque, NEFT, UPI
    transactionId: String,
    notes: String
  }],
  
  // Attachments
  attachments: [String],
  
  notes: String,
  createdBy: { type: ObjectId, ref: 'User' },
  createdAt: Date,
  updatedAt: Date
}
```

### 11. Document Schema
```javascript
{
  _id: ObjectId,
  projectId: { type: ObjectId, ref: 'Project', required: true },
  documentName: String (required),
  
  documentType: {
    type: String,
    enum: [
      'contract',
      'drawing',
      'bill',
      'approval',
      'noc',
      'certificate',
      'report',
      'photo',
      'other'
    ],
    required: true
  },
  
  // File Details
  fileUrl: String (required),
  fileSize: Number, // bytes
  fileType: String, // pdf, jpg, dwg, etc.
  
  // Metadata
  uploadedBy: { type: ObjectId, ref: 'User' },
  uploadDate: Date,
  
  // Categorization
  phase: String, // Foundation, Structure, etc.
  tags: [String],
  
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 12. Lead Schema
```javascript
{
  _id: ObjectId,
  name: String (required),
  phone: String (required),
  email: String,
  
  // Lead Source
  source: {
    type: String,
    enum: ['website', 'referral', 'call', 'email', 'social_media', 'other'],
    required: true
  },
  
  // Interest
  interestedProjectType: {
    type: String,
    enum: ['residential', 'commercial', 'industrial', 'renovation']
  },
  estimatedBudget: String,
  location: String,
  
  // Status
  status: {
    type: String,
    enum: ['new', 'contacted', 'interested', 'negotiation', 'converted', 'lost'],
    default: 'new'
  },
  
  // Follow-up
  followUpDate: Date,
  assignedTo: { type: ObjectId, ref: 'User' },
  
  // Notes & History
  notes: String,
  interactionHistory: [{
    date: Date,
    type: String, // Call, Email, Meeting
    notes: String,
    userId: { type: ObjectId, ref: 'User' }
  }],
  
  // Conversion
  convertedToClientId: { type: ObjectId, ref: 'Client' },
  convertedDate: Date,
  
  createdAt: Date,
  updatedAt: Date
}
```

### 13. Workforce / Employee Schema
```javascript
{
  _id: ObjectId,
  employeeCode: String (unique, auto-generated), // EMP-001
  name: String (required),
  phone: String,
  
  // Role
  role: {
    type: String,
    enum: [
      'site_engineer',
      'supervisor',
      'mason',
      'carpenter',
      'electrician',
      'plumber',
      'painter',
      'helper',
      'labor',
      'operator', // machine operator
      'other'
    ],
    required: true
  },
  
  // Employment Type
  employmentType: {
    type: String,
    enum: ['permanent', 'contract', 'daily_wage'],
    required: true
  },
  
  // Rate Structure
  ratePerDay: Number,
  ratePerHour: Number,
  overtimeRate: Number, // per hour
  
  // Skills (optional)
  skills: [String],
  
  // Current Assignment
  currentProjects: [{ type: ObjectId, ref: 'Project' }],
  
  // Status
  status: {
    type: String,
    enum: ['active', 'inactive', 'terminated'],
    default: 'active'
  },
  
  // Metadata
  joinDate: Date,
  notes: String,
  createdBy: { type: ObjectId, ref: 'User' },
  createdAt: Date,
  updatedAt: Date
}
```

### 14. Attendance / Work Log Schema
```javascript
{
  _id: ObjectId,
  projectId: { type: ObjectId, ref: 'Project', required: true },
  employeeId: { type: ObjectId, ref: 'Workforce', required: true },
  
  // Date
  date: Date (required),
  
  // Work Hours
  hoursWorked: Number,
  isFullDay: { type: Boolean, default: true },
  overtimeHours: Number,
  
  // Shift (optional)
  shift: {
    type: String,
    enum: ['day', 'night', 'both']
  },
  
  // Work Details
  workType: String, // e.g., "Foundation excavation", "Brickwork"
  taskId: { type: ObjectId, ref: 'Task' }, // optional link to task
  
  // Cost Calculation (auto-calculated)
  regularCost: Number,
  overtimeCost: Number,
  totalCost: Number,
  
  // Status
  status: {
    type: String,
    enum: ['present', 'absent', 'half_day', 'leave'],
    default: 'present'
  },
  
  // Marked By
  markedBy: { type: ObjectId, ref: 'User' }, // Site Coordinator
  remarks: String,
  
  createdAt: Date,
  updatedAt: Date
}
```

### 15. Labor Cost Summary Schema
```javascript
{
  _id: ObjectId,
  projectId: { type: ObjectId, ref: 'Project', required: true },
  
  // Time Period
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'phase', 'total'],
    required: true
  },
  startDate: Date,
  endDate: Date,
  
  // Phase (if applicable)
  phase: {
    type: String,
    enum: [
      'site_preparation',
      'foundation',
      'superstructure',
      'services_installation',
      'finishing'
    ]
  },
  
  // Budget
  estimatedLaborBudget: Number,
  
  // Actual Costs
  actualLaborCost: Number,
  regularHoursCost: Number,
  overtimeCost: Number,
  
  // Breakdown by Role
  roleWiseCost: [{
    role: String,
    estimatedCost: Number,
    actualCost: Number,
    variance: Number,
    variancePercentage: Number
  }],
  
  // Variance
  variance: Number, // Actual - Estimated
  variancePercentage: Number,
  
  // Status
  status: {
    type: String,
    enum: ['within_budget', 'slight_overrun', 'high_overrun', 'under_budget'],
    default: 'within_budget'
  },
  
  // Metrics
  totalWorkforce: Number,
  totalManDays: Number,
  averageCostPerDay: Number,
  
  // AI Insights (optional)
  aiInsights: {
    analysis: String,
    rootCauses: [String],
    recommendations: [String],
    trend: String, // increasing, decreasing, stable
    generatedAt: Date
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

---

## 📅 Development Phases (Aligned with Construction Lifecycle)

### Phase 1: Foundation & Authentication (Week 1-2)
**Goal**: Set up development environment and core infrastructure
**Maps to**: Pre-Project Stage (System Setup)

#### Backend Tasks:
1. Initialize Node.js project
   ```bash
   mkdir server && cd server
   npm init -y
   npm install express mongoose dotenv bcryptjs jsonwebtoken cors express-validator helmet morgan
   npm install -D nodemon
   ```

2. Set up MongoDB connection
3. Create User model and authentication routes
4. Implement JWT-based authentication
5. Set up middleware (auth, error handling)
6. Test APIs with Postman

#### Frontend Tasks:
1. Initialize React app
   ```bash
   npx create-react-app client
   cd client
   npm install react-router-dom redux @reduxjs/toolkit axios formik yup @mui/material @emotion/react @emotion/styled
   ```

2. Set up folder structure
3. Create authentication pages (Login, Register)
4. Set up Redux store for authentication
5. Create protected route component
6. Implement API service layer

#### Deliverables:
- ✅ Working login/logout system
- ✅ Role-based access control (Admin, Director, Site Coordinator)
- ✅ Protected routes on frontend
- ✅ JWT token management

---

### Phase 2: Pre-Project & Lead Management (Week 3-4)
**Goal**: Lead capture, feasibility assessment, and client onboarding
**Maps to**: Pre-Project Stage (Land & Legal Readiness, Feasibility)

#### Backend Tasks:
1. Create models: Lead, Client, Contact
2. Implement lead management APIs
3. Add lead-to-client conversion logic
4. Create client management APIs
5. Implement lead source tracking

#### Frontend Tasks:
1. Build lead capture form (website enquiry, referral, call)
2. Create lead pipeline view (New → Contacted → Interested → Converted)
3. Add client management interface
4. Implement lead assignment to sales executives
5. Build interaction history tracker

#### Key Features:
- Lead source tracking (website, referral, call)
- Lead qualification and scoring
- Client onboarding with multiple contacts
- Feasibility discussion notes
- Lead conversion workflow

**Lifecycle Alignment**: Captures enquiries before project starts, enables ROI discussion

---

### Phase 3: Planning & Project Creation (Week 5-6)
**Goal**: Project setup with planning and design documentation
**Maps to**: Planning & Design Stage

#### Backend Tasks:
1. Create Project model with comprehensive fields
2. Implement project CRUD APIs
3. Add Document model for drawings/plans
4. Create Milestone model (Foundation, Structure, etc.)
5. Implement auto project code generation (PRJ-2026-001)

#### Frontend Tasks:
1. Build project creation wizard:
   - Step 1: Basic details (name, type, location)
   - Step 2: Client selection
   - Step 3: Technical specs (area, floors, quality)
   - Step 4: Budget and timeline
2. Create document upload interface
3. Build milestone planning view
4. Add project dashboard

#### Key Features:
- Multi-step project creation wizard
- Document categorization (Architectural, Structural, MEP)
- Milestone definition with planned dates
- Project type classification (Residential/Commercial/Industrial)
- Location mapping (optional Google Maps integration)

**Lifecycle Alignment**: Captures architectural plans, structural designs, and MEP drawings

---

### Phase 4: Approvals & Compliance Module (Week 7-8)
**Goal**: Track statutory approvals and document expiry
**Maps to**: Approvals & Compliance Stage

#### Backend Tasks:
1. Add approvals field to Project schema
2. Create Compliance model (document type, expiry date, status)
3. Implement document expiry checker (cron job)
4. Build notification system (email + SMS alerts)
5. Add approval workflow APIs

#### Frontend Tasks:
1. Build compliance dashboard:
   - Building Plan Approval
   - Fire NOC
   - Environmental Clearance
   - RERA Registration
   - Labour Registration
2. Create document upload with expiry date
3. Add approval status tracker (Pending → Submitted → Approved)
4. Build alert system (30-day, 15-day warnings)
5. Implement document renewal reminders

#### Key Features:
- **Smart Document Expiry Management** ⭐
- Approval checklist for each project
- Auto-alerts before expiry
- System block if critical document expired
- Approval history tracking

**Lifecycle Alignment**: Ensures no illegal construction, tracks all statutory requirements

---

### Phase 5: Resource Mobilization (Week 9-10)
**Goal**: Vendor management and team assignment
**Maps to**: Resource Mobilization Stage

#### Backend Tasks:
1. Create Vendor model with performance tracking
2. Implement vendor CRUD APIs
3. Add vendor rate list management
4. Create User management APIs (team members)
5. Implement project-to-user assignment logic
6. Build vendor performance aggregation pipeline

#### Frontend Tasks:
1. Build vendor management interface:
   - Vendor onboarding form
   - Rate list management
   - Contact details
   - Performance scorecard
2. Create team assignment interface:
   - Assign Project Manager
   - Assign Site Coordinator
   - Assign supporting staff
3. Build vendor comparison view
4. Add vendor search and filtering

#### Key Features:
- **Vendor Performance Intelligence** ⭐⭐
- Vendor scorecard (delivery punctuality, quality, pricing)
- Rate comparison across vendors
- Historical performance analysis
- Team role assignment
- Vendor categorization (Cement, Steel, Labor, etc.)
- **Labor & Workforce Cost Tracking** ⭐⭐ (Basic setup)
- Workforce records (name, role, rate)
- Employment type (permanent, contract, daily wage)
- Project assignments

**Lifecycle Alignment**: Assembles all resources (people, materials, vendors) before execution

---

### Phase 6: Material Estimation Engine (Week 11-13)
**Goal**: Core differentiator - AI-assisted estimation
**Maps to**: Planning Stage (Pre-construction material planning) & Resource Mobilization

#### Backend Tasks:
1. Create Estimation model
2. Implement rule-based calculation engine
   ```javascript
   // estimationEngine.js
   const calculateMaterials = (builtUpArea, floors, constructionType) => {
     // Civil engineering formulas
     const cementBags = builtUpArea * 0.4 * floors; // Example rule
     const steelKg = builtUpArea * 8 * floors;
     // ... more calculations
     return { cement: cementBags, steel: steelKg, ... };
   };
   ```

3. Integrate OpenAI API for insights
   ```javascript
   const getAIInsights = async (estimationData) => {
     const prompt = `Analyze this construction estimation: ${JSON.stringify(estimationData)}. 
     Provide insights on cost optimization and potential issues.`;
     
     const response = await openai.chat.completions.create({
       model: "gpt-4",
       messages: [{ role: "user", content: prompt }]
     });
     
     return response.choices[0].message.content;
   };
   ```

4. Create estimation API endpoints
5. Add version control for estimations

#### Frontend Tasks:
1. Build estimation form with inputs:
   - Built-up area
   - Number of floors
   - Construction type
   - Quality level
2. Display material breakdown in tables
3. Show AI insights in dedicated section
4. Add cost comparison charts
5. Export to PDF functionality

#### Civil Engineering Rules to Implement:
- **Cement**: 0.4 bags per sq ft for RCC, 0.2 for brickwork
- **Steel**: 8-10 kg per sq ft for multi-story buildings (adjust for seismic zone)
- **Bricks**: 8 bricks per sq ft of 9" wall
- **Sand**: 1.5 cubic ft per sq ft of plastering
- **Concrete**: 0.135 cubic meters per sq ft for slab
- **Foundation**: Depth varies by soil type (black cotton, red soil, etc.)

**Key Feature**: **AI-Powered Smart Estimation Engine** ⭐⭐⭐ (BIGGEST USP)

**Lifecycle Alignment**: Calculates material requirements before procurement, enables accurate quotations

---

### Phase 7: Quotation & Invoice Management (Week 14-15)
**Goal**: Financial documentation and client quotations
**Maps to**: Pre-Construction (Client quotations) & Execution (Billing)

#### Backend Tasks:
1. Create Quotation and Invoice models
2. Implement quotation generation from estimation
3. Build invoice tracking with payment history
4. Create PDF generation service using PDFKit or Puppeteer
5. Implement auto-numbering (QUO-2026-001, INV-2026-001)
6. Add approval workflow for high-value quotations

#### Frontend Tasks:
1. Build quotation builder interface
2. Create invoice management page with payment tracking
3. Add payment recording functionality
4. Show pending payments dashboard (Accounts Manager view)
5. Implement PDF preview and download
6. Build approval interface for Director (>₹50L quotes)

**Key Features**:
- Estimation → Quotation conversion
- Professional PDF generation
- Payment tracking (Paid, Pending, Overdue)
- Approval workflow based on amount

**Lifecycle Alignment**: Bridges planning (quotation) to execution (invoicing)

---

### Phase 8: Construction Execution - Task Management (Week 16-17)
**Goal**: Daily site execution tracking
**Maps to**: Construction Execution Stage (Site Prep → Foundation → Superstructure → Finishing)

#### Backend Tasks:
1. Create Task model with assignments
2. Implement task CRUD APIs
3. Add task status workflow (Pending → In Progress → Completed)
4. Create task dependencies logic
5. Build progress calculation for milestones
6. Add photo upload to tasks

#### Frontend Tasks:
1. Build task board (Kanban-style):
   - Pending column
   - In Progress column
   - Completed column
2. Create milestone timeline view
3. Add task creation by phase:
   - Site Preparation tasks
   - Foundation tasks
   - Superstructure tasks
   - Finishing tasks
4. Implement drag-and-drop for status updates
5. Add task assignment to Site Coordinator/Engineer
6. Build daily task view for field workers

**Key Features**:
- Phase-wise task categorization
- Visual task board
- Photo documentation per task
- Task dependencies (e.g., PCC before footing)
- Progress tracking per milestone

**Lifecycle Alignment**: Directly maps to construction execution phases

---

### Phase 9: WhatsApp Integration & Mobile PWA (Week 18-19)
**Goal**: Field updates via WhatsApp and mobile app
**Maps to**: Construction Execution Stage (Real-time updates)

#### Backend Tasks:
1. Integrate Twilio API for WhatsApp
2. Create webhook for incoming WhatsApp messages
3. Implement command parser:
   - "1 done" → Mark task complete
   - "Photo" → Trigger photo upload
   - "Status" → Send today's tasks
4. Build notification service for task assignments
5. Create offline sync logic for mobile app

#### Frontend Tasks:
1. Build Progressive Web App (PWA) for mobile:
   - Service worker for offline support
   - Task list view optimized for mobile
   - Camera integration for photos
   - GPS tagging for photos
   - One-tap attendance marking
2. Create WhatsApp bot interface (admin config)
3. Build notification preferences

**Key Features**:
- **WhatsApp Integration** ⭐⭐⭐ (Game Changer)
- **Mobile-First PWA** ⭐⭐⭐
- Offline capability (sync when online)
- Voice-to-text task updates
- Zero training for field workers

**Lifecycle Alignment**: Enables real-time execution tracking from field

---

### Phase 10: Quality Control & Cost Tracking (Week 20-21)
**Goal**: Material wastage analytics and budget monitoring
**Maps to**: Quality, Safety & Cost Control Stage
#### Backend Tasks:
1. Create Material Consumption model
2. Implement wastage calculation logic:
   - Estimated vs Actual tracking
   - Wastage percentage by material
   - Cost impact calculation
3. Build budget tracking aggregation:
   - Budget vs Actual by phase
   - Burn rate calculation
   - Overrun prediction
4. Create AI alert system for anomalies
5. Implement vendor bill tracking

#### Frontend Tasks:
1. Build wastage analytics dashboard:
   - Material-wise wastage report
   - Root cause identification
   - Cost impact visualization
2. Create budget tracking interface:
   - Phase-wise budget vs actual
   - Cost trend charts
   - Overrun alerts
3. Add material consumption entry (daily/weekly)
4. Build vendor bill verification interface
5. Implement BOQ vs Actual comparison

**Key Features**:
- **Material Wastage Analytics** ⭐⭐
- **Real-Time Budget Tracking** ⭐⭐
- AI-powered cost anomaly detection
- Predictive overrun alerts
- Savings opportunity identification

**Lifecycle Alignment**: Core to cost control during construction

---

### Phase 11: Client Portal & Live Progress Feed (Week 22)
**Goal**: Client transparency and communication
**Maps to**: Execution Stage (Client updates) & Handover

#### Backend Tasks:
1. Create Viewer role with limited permissions
2. Implement client-specific APIs (only assigned projects)
3. Build activity feed generator
4. Create shared document logic
5. Add client query/feedback system

#### Frontend Tasks:
1. Build client portal:
   - Project progress view (percentage)
   - Milestone timeline
   - Live activity feed
   - Photo gallery
   - Documents section
   - Payment summary
2. Create client query submission form
3. Add shared document viewer
4. Build progress visualization

**Key Features**:
- **Client Portal with Live Progress** ⭐⭐
- Real-time activity feed
- Milestone tracking for clients
- Document sharing (selective)
- Payment transparency
- Query management

**Lifecycle Alignment**: Keeps client informed throughout construction

---

### Phase 12: Document Management (Week 23)
**Goal**: Centralized document repository
**Maps to**: All Stages (Documents throughout lifecycle)

#### Backend Tasks:
1. Set up Cloudinary or AWS S3
2. Implement file upload middleware with Multer
3. Enhance Document model with categorization
4. Build document API (upload, download, delete, search)
5. Add file type validation and virus scanning
6. Implement version control

#### Frontend Tasks:
1. Build document upload interface with drag-drop
2. Create document gallery/list view
3. Add filters by:
   - Document type (Contract, Drawing, Bill, etc.)
   - Project phase
   - Date range
4. Implement file preview (PDF viewer)
5. Add document search functionality
6. Build document sharing with clients

**Key Features**:
- Categorized storage (by type, phase, project)
- Version control for drawings
- Compliance document tracking
- Client-shared documents
- As-built drawing repository

**Lifecycle Alignment**: Supports all stages from planning to handover

---

### Phase 13: Reporting & Dashboards (Week 24-25)
**Goal**: Data visualization, insights, and decision support
**Maps to**: Quality & Cost Control, Management Reporting

#### Backend Tasks:
1. Create role-based dashboard aggregation APIs:
   - Director Dashboard (Revenue, Profit, Projects)
   - Project Manager Dashboard (Tasks, Budget, Progress)
   - Accounts Dashboard (Receivables, Payables, Cash Flow)
   - Site Coordinator Dashboard (Today's Tasks, Materials)
2. Build comprehensive report APIs:
   - Project status reports
   - Financial reports (P&L, Cash Flow)
   - Vendor performance reports
   - Material cost analysis
   - Wastage reports
3. Implement AI insights endpoint (GPT-4 integration)
4. Add export to PDF/Excel functionality

#### Frontend Tasks:
1. Build role-specific dashboards (as per USER_ROLES document):
   - **Director**: Revenue, profit, approvals, AI insights
   - **Project Manager**: Assigned projects, tasks, budget alerts
   - **Accounts**: Receivables, payables, overdue invoices
   - **Site Coordinator**: Today's tasks, attendance, materials
2. Create comprehensive reports:
   - Budget vs Actual with variance analysis
   - Project progress reports
   - Vendor comparison reports
3. Add AI insights panel:
   - Cost anomaly alerts
   - Delay predictions
   - Vendor recommendations
   - Natural language queries
4. Implement export functionality

**Key Features**:
- **AI Insights Dashboard** ⭐⭐
- Role-based dashboard customization
- Real-time metrics
- Predictive analytics
- Natural language queries ("Which project is most delayed?")

**Lifecycle Alignment**: Provides visibility and control across all stages

---

### Phase 14: Inspection & Handover Module (Week 26)
**Goal**: Completion checklist and handover documentation
**Maps to**: Inspections & Certifications, Project Completion & Handover

#### Backend Tasks:
1. Create Inspection model (type, status, certificate)
2. Create SnagList model (issues identified, resolution status)
3. Implement handover checklist logic
4. Build completion certificate generator
5. Add final payment tracking

#### Frontend Tasks:
1. Build inspection checklist:
   - Structural stability certificate
   - Fire safety approval
   - Electrical safety clearance
   - Water & sewage connection
2. Create snag list management:
   - Issue reporting
   - Photo documentation
   - Resolution tracking
   - Client approval
3. Build handover interface:
   - Client walkthrough checklist
   - Key handover documentation
   - As-built drawing sharing
   - Warranty certificate generation
   - Final payment reconciliation
4. Add completion certificate generator

**Key Features**:
- Pre-handover inspection checklist
- Snag list with photo evidence
- Client walkthrough tracker
- Automated certificate generation
- Handover documentation package

**Lifecycle Alignment**: Ensures quality handover and project closure

---

### Phase 15: Post-Construction & Warranty (Week 27)
**Goal**: Warranty tracking and post-handover support
**Maps to**: Post-Construction Stage (Defect Liability, Maintenance)

#### Backend Tasks:
1. Create Warranty model (item, duration, expiry)
2. Create Defect/Issue model (post-handover complaints)
3. Implement warranty expiry alerts
4. Build maintenance request tracking
5. Add final audit report generation

#### Frontend Tasks:
1. Build warranty tracker:
   - Item-wise warranty (structure, plumbing, electrical)
   - Expiry alerts
   - Warranty certificate repository
2. Create defect management:
   - Client issue submission
   - Issue categorization
   - Resolution tracking
   - SLA monitoring
3. Add maintenance request system
4. Build final audit report

**Key Features**:
- Warranty expiry alerts
- Defect liability period tracking
- Client support ticket system
- Maintenance request management
- Final audit and closure reports

**Lifecycle Alignment**: Completes the full lifecycle with post-handover support

---

### Phase 16: Testing & Optimization (Week 28-29)
**Goal**: Ensure quality and performance

#### Tasks:
1. Unit testing (Jest for backend, React Testing Library for frontend)
2. Integration testing
3. API performance testing
4. UI/UX refinements
5. Security audit
6. Code optimization
7. Bug fixes

---

### Phase 17: Deployment & Launch (Week 30-31)
**Goal**: Go live

#### Tasks:
1. Set up production environment
2. Configure environment variables
3. Deploy backend (Render, Railway, or AWS)
4. Deploy frontend (Vercel, Netlify, or AWS S3)
5. Set up CI/CD pipeline
6. Monitor application
7. Create user documentation

---

## 🔌 API Endpoints Structure

### Authentication
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
GET    /api/auth/me                - Get current user
POST   /api/auth/refresh           - Refresh JWT token
POST   /api/auth/forgot-password   - Send password reset email
PUT    /api/auth/reset-password    - Reset password
```

### Users
```
GET    /api/users                  - Get all users (Admin only)
GET    /api/users/:id              - Get user by ID
PUT    /api/users/:id              - Update user
DELETE /api/users/:id              - Delete user (Admin only)
PUT    /api/users/:id/status       - Activate/Deactivate user
```

### Clients
```
GET    /api/clients                - Get all clients (with pagination & filters)
GET    /api/clients/:id            - Get client by ID
POST   /api/clients                - Create client
PUT    /api/clients/:id            - Update client
DELETE /api/clients/:id            - Delete client
GET    /api/clients/:id/contacts   - Get client contacts
POST   /api/clients/:id/contacts   - Add contact to client
PUT    /api/contacts/:id           - Update contact
DELETE /api/contacts/:id           - Delete contact
```

### Projects
```
GET    /api/projects               - Get all projects (with filters)
GET    /api/projects/:id           - Get project by ID
POST   /api/projects               - Create project
PUT    /api/projects/:id           - Update project
DELETE /api/projects/:id           - Delete project
PUT    /api/projects/:id/status    - Update project status
GET    /api/projects/:id/tasks     - Get project tasks
GET    /api/projects/:id/milestones - Get project milestones
GET    /api/projects/:id/documents - Get project documents
GET    /api/projects/:id/invoices  - Get project invoices
GET    /api/projects/:id/summary   - Get project financial summary
```

### Tasks
```
GET    /api/tasks                  - Get all tasks
GET    /api/tasks/:id              - Get task by ID
POST   /api/tasks                  - Create task
PUT    /api/tasks/:id              - Update task
DELETE /api/tasks/:id              - Delete task
PUT    /api/tasks/:id/status       - Update task status
POST   /api/tasks/:id/comments     - Add comment to task
```

### Vendors
```
GET    /api/vendors                - Get all vendors
GET    /api/vendors/:id            - Get vendor by ID
POST   /api/vendors                - Create vendor
PUT    /api/vendors/:id            - Update vendor
DELETE /api/vendors/:id            - Delete vendor
GET    /api/vendors/:id/performance - Get vendor performance metrics
PUT    /api/vendors/:id/rating     - Update vendor rating
```

### Estimations
```
GET    /api/estimations            - Get all estimations
GET    /api/estimations/:id        - Get estimation by ID
POST   /api/estimations            - Create estimation
PUT    /api/estimations/:id        - Update estimation
DELETE /api/estimations/:id        - Delete estimation
POST   /api/estimations/calculate  - Calculate material estimation
POST   /api/estimations/:id/ai-insights - Get AI insights
POST   /api/estimations/:id/finalize - Finalize estimation
```

### Quotations
```
GET    /api/quotations             - Get all quotations
GET    /api/quotations/:id         - Get quotation by ID
POST   /api/quotations             - Create quotation
PUT    /api/quotations/:id         - Update quotation
DELETE /api/quotations/:id         - Delete quotation
POST   /api/quotations/:id/generate-pdf - Generate PDF
POST   /api/quotations/:id/send    - Send quotation to client
PUT    /api/quotations/:id/approve - Approve quotation
```

### Invoices
```
GET    /api/invoices               - Get all invoices
GET    /api/invoices/:id           - Get invoice by ID
POST   /api/invoices               - Create invoice
PUT    /api/invoices/:id           - Update invoice
DELETE /api/invoices/:id           - Delete invoice
POST   /api/invoices/:id/payment   - Record payment
GET    /api/invoices/pending       - Get all pending invoices
GET    /api/invoices/overdue       - Get overdue invoices
```

### Documents
```
GET    /api/documents              - Get all documents
GET    /api/documents/:id          - Get document by ID
POST   /api/documents/upload       - Upload document
DELETE /api/documents/:id          - Delete document
GET    /api/documents/:id/download - Download document
```

### Leads
```
GET    /api/leads                  - Get all leads
GET    /api/leads/:id              - Get lead by ID
POST   /api/leads                  - Create lead
PUT    /api/leads/:id              - Update lead
DELETE /api/leads/:id              - Delete lead
POST   /api/leads/:id/convert      - Convert lead to client
PUT    /api/leads/:id/status       - Update lead status
POST   /api/leads/:id/interaction  - Add interaction history
```

### Reports
```
GET    /api/reports/dashboard      - Get dashboard data
GET    /api/reports/projects       - Get project reports
GET    /api/reports/financial      - Get financial reports
GET    /api/reports/vendors        - Get vendor reports
GET    /api/reports/materials      - Get material cost analysis
POST   /api/reports/export         - Export report to Excel
```

### Workforce & Labor Cost
```
GET    /api/workforce              - Get all workforce records
GET    /api/workforce/:id          - Get workforce by ID
POST   /api/workforce              - Create workforce record
PUT    /api/workforce/:id          - Update workforce
DELETE /api/workforce/:id          - Delete workforce
GET    /api/workforce/role/:role   - Get workforce by role
GET    /api/workforce/project/:projectId - Get workforce assigned to project

GET    /api/attendance             - Get attendance records (with filters)
GET    /api/attendance/:id         - Get attendance by ID
POST   /api/attendance/mark        - Mark attendance (bulk or single)
PUT    /api/attendance/:id         - Update attendance
GET    /api/attendance/project/:projectId - Get project attendance
GET    /api/attendance/date/:date  - Get attendance for specific date
GET    /api/attendance/employee/:employeeId - Get employee attendance history

GET    /api/labor-cost/project/:projectId - Get labor cost summary
GET    /api/labor-cost/phase/:projectId/:phase - Get phase-wise labor cost
POST   /api/labor-cost/calculate   - Calculate labor cost for period
GET    /api/labor-cost/variance/:projectId - Get budget variance analysis
GET    /api/labor-cost/trend/:projectId - Get labor cost trends
POST   /api/labor-cost/ai-insights - Get AI insights on labor costs
```

### AI Features
```
POST   /api/ai/query               - Natural language query
POST   /api/ai/insights            - Get AI insights for project
POST   /api/ai/cost-anomaly        - Detect cost anomalies
POST   /api/ai/vendor-recommendation - Get vendor recommendations
POST   /api/ai/labor-analysis      - Analyze labor cost patterns
```

---

## 🔐 Security & Best Practices

### Authentication & Authorization
1. **JWT Token Strategy**:
   - Access token (15 minutes expiry)
   - Refresh token (7 days expiry, stored in httpOnly cookie)
   - Token blacklisting for logout

2. **Password Security**:
   - Bcrypt with salt rounds = 12
   - Minimum 8 characters, require special chars
   - Password reset via email OTP

3. **Role-Based Access Control**:
   ```javascript
   // Middleware example
   const authorize = (...roles) => {
     return (req, res, next) => {
       if (!roles.includes(req.user.role)) {
         return res.status(403).json({ message: 'Access denied' });
       }
       next();
     };
   };
   
   // Usage
   router.delete('/users/:id', auth, authorize('admin'), deleteUser);
   ```

### Data Validation
1. Backend: express-validator for all inputs
2. Frontend: Formik + Yup for form validation
3. Mongoose schema validation
4. File upload validation (type, size)

### Security Headers
```javascript
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

### Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### Environment Variables
```bash
# .env file
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# OpenAI
OPENAI_API_KEY=sk-...

# Cloudinary
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=...
SMTP_PASSWORD=...
```

### Error Handling
```javascript
// Global error handler
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
```

---

## 🚀 Deployment Strategy

### Backend Deployment (Render / Railway)
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables
4. Deploy

```yaml
# render.yaml
services:
  - type: web
    name: construction-crm-api
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: MONGO_URI
        sync: false
      - key: JWT_SECRET
        sync: false
```

### Frontend Deployment (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

```bash
# .env.production
REACT_APP_API_URL=https://your-api.onrender.com
```

### Database (MongoDB Atlas)
1. Create cluster
2. Set up network access (allow from anywhere for cloud deployment)
3. Create database user
4. Get connection string

### File Storage (Cloudinary)
1. Create account
2. Get API credentials
3. Configure in backend

---

## 🧪 Testing Strategy

### Backend Testing
```javascript
// Jest + Supertest
const request = require('supertest');
const app = require('../server');

describe('Auth API', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      });
    
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
  });
});
```

### Frontend Testing
```javascript
// React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import LoginPage from './LoginPage';

test('renders login form', () => {
  render(<LoginPage />);
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});
```

---

## 📊 Key Metrics to Track

### Business Metrics
- Number of active projects
- Total project value
- Average project duration
- Client retention rate
- Lead conversion rate

### Technical Metrics
- API response time
- Database query performance
- Error rate
- Uptime
- User session duration

---

## 🎯 Post-Launch Roadmap

### Phase 11: Advanced Features (Future)
1. **Mobile App** (React Native)
2. **Real-time Updates** (Socket.io)
3. **Gantt Chart** for project planning
4. **WhatsApp Integration** for notifications
5. **Advanced AI**:
   - Predictive analytics for project delays
   - Computer vision for site progress tracking
   - Chatbot for queries
6. **Accounting Module**:
   - Profit & Loss statement
   - Balance sheet
   - Tax calculations
7. **Advanced HR Module** (beyond project cost tracking):
   - Full employee lifecycle management
   - Leave management
   - Payroll processing
   - Tax compliance (PF, ESI)
   - Performance appraisals
   
   **Note**: Basic workforce & labor cost tracking already included in core system

---

## 💡 Key Differentiators for Your CRM

1. **AI-Powered Estimation**: 
   - Saves hours of manual calculation
   - Reduces estimation errors
   - Provides intelligent insights

2. **Construction-Specific Workflow**:
   - Maps to real construction lifecycle
   - Approval tracking built-in
   - Phase-wise milestone management

3. **Complete Financial Visibility**:
   - Real-time budget tracking
   - Vendor payment management
   - Profit margin analysis

4. **Simple Yet Powerful**:
   - Not overengineered
   - Focused on construction companies
   - Easy to use for non-technical users

---

## 🎓 Learning Resources

### MERN Stack
- [MongoDB University](https://university.mongodb.com/) - Free courses
- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev)

### AI Integration
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Prompt Engineering Guide](https://www.promptingguide.ai/)

### Construction Domain
- IS codes for construction
- Civil engineering estimation guides
- Construction project management books

---

## 📝 Next Steps

1. **Set up development environment**
   - Install Node.js, MongoDB, VS Code
   - Create project folders
   - Initialize Git repository

2. **Start with Phase 1**
   - Build authentication system
   - Test thoroughly before moving forward

3. **Follow incremental development**
   - Complete one phase at a time
   - Test each feature before proceeding
   - Keep committing to Git

4. **Build MVP first (Layer 1)**
   - Focus on core features
   - Get feedback from potential users
   - Then add Layer 2 features

---

## 🏆 Success Criteria

Your project will be successful when:
- ✅ Users can manage projects end-to-end
- ✅ Material estimation is accurate (within 10% variance)
- ✅ Financial tracking shows real-time data
- ✅ AI provides actionable insights
- ✅ System is secure and performant
- ✅ UI is intuitive for non-technical users

---

## 📞 Support & Maintenance Plan

### Monitoring
- Set up error tracking (Sentry)
- Monitor API performance (New Relic)
- Set up uptime monitoring (UptimeRobot)

### Backups
- MongoDB automated backups (daily)
- Code repository backups
- Document storage backups

### Updates
- Security patches (monthly)
- Feature updates (quarterly)
- Bug fixes (as needed)

---

**Good luck with your construction CRM project! 🚀🏗️**

This is a comprehensive, exam-worthy, and startup-ready guide. Follow it step by step, and you'll have a production-ready construction management system.
