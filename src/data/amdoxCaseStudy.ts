import type { CaseStudy } from '@/types'

/* Written from the AMDox ERP codebase, git history and README (Oct–Nov 2026). */
export const amdoxErp: CaseStudy = {
  slug: 'amdox-erp',
  title: 'AMDox ERP',
  subtitle: 'Finance, HR, supply chain and projects in one place',
  period: 'Oct – Nov 2026',
  role: 'Full-Stack Developer',
  category: 'Full-Stack (MERN)',
  stack: [
    'React 19',
    'Vite',
    'React Router 7',
    'Tailwind CSS 4',
    'Node.js',
    'Express 5',
    'MongoDB',
    'Mongoose',
    'JWT',
    'bcrypt',
    'Zod',
    'Vitest',
    'GitHub Actions',
  ],
  liveUrl: 'https://amdox-erp-psi.vercel.app',
  githubUrl: 'https://github.com/omjyotiprakash/amdox-erp',

  overview:
    'AMDox ERP is a web-based enterprise resource planning system for small and mid-sized organisations. It brings a general ledger, payables and receivables, an HR suite (employees, attendance, leave, payroll), a supply chain module (inventory, vendors, purchase orders, demand forecast) and project management (budgets, milestones, resource allocation) into one application. Admins control exactly what each person can see and do through configurable roles, and every employee gets a self-service “My Profile” area for their own attendance, leave and payslips. It is responsive and installable as a PWA, so it feels like a native app on phones.',

  theProblem:
    'Small businesses often run finance, HR, stock and projects in separate spreadsheets or tools. The data drifts apart, and nobody has a single view of overdue invoices, low stock or late projects. Access is also all-or-nothing: there is no easy way to let HR staff see payroll while keeping them out of finance. AMDox ERP puts everything in one database, with per-module permissions enforced on the server.',

  whyIBuiltIt:
    'I wanted to build something with real business rules, not just CRUD screens. I started with a frontend running on sample data, then built the backend module by module — auth, finance, HR, supply chain and projects, dashboard and settings, then a hardening pass — wiring every screen to real data along the way. Two principles guided it: security belongs on the server, and the data model and rules come before the UI. So the business rules live in a service layer, and permissions are re-checked on every request no matter what the UI hides.',

  technicalRequirements: [
    'JWT authentication: register, login, change password and session restore',
    'Bootstrap flow: the first registered user becomes Admin, then public sign-up closes',
    'Role-based access control: 7 modules × 4 actions (view / create / edit / delete), custom roles and 3 built-in system roles',
    'Server-side validation with Zod on every write route',
    'Finance: ledger transactions, payables and receivables with derived “Overdue” status, monthly income-vs-expense report with CSV export',
    'HR: employee directory, daily attendance, leave requests with approval workflow and overlap detection, monthly payroll generation',
    'Supply chain: inventory with derived stock status, vendors, purchase orders with a forward-only state machine, rule-based demand forecast',
    'Projects: CRUD with embedded milestones and resource allocation capped at 100% per employee',
    'Employee self-service scoped to the signed-in user’s own record',
    'Role-filtered dashboard and live computed notifications',
    'Admin: company settings, integration toggles, user management and an audit log',
    'Search, filters and server-side pagination on list endpoints',
    'Mobile-first UI: bottom tab bar, bottom-sheet dialogs, tables that turn into cards, PWA manifest',
    'CI running backend and frontend tests plus a production build on every PR',
  ],

  technologySelection: [
    { tech: 'React 19 + Vite 8', reason: 'Fast single-page dashboard with instant dev reloads and an optimised production build.' },
    { tech: 'React Router 7', reason: 'Nested routes under a PrivateRoute layout guard that validates the session before rendering.' },
    { tech: 'Tailwind CSS 4', reason: 'Utility-first styling that made the mobile layouts (bottom nav, sheets, card tables) quick to build.' },
    { tech: 'React Context', reason: 'Auth, notifications and confirm dialogs are the only global state — no need for Redux.' },
    { tech: 'Express 5', reason: 'Lean REST API; Express 5 forwards errors thrown in async handlers automatically, which keeps controllers clean.' },
    { tech: 'MongoDB + Mongoose 9', reason: 'Flexible documents (e.g. embedded milestones, nested permission matrix) plus indexes and aggregation pipelines.' },
    { tech: 'jsonwebtoken + bcryptjs', reason: 'Stateless signed tokens and bcrypt password hashing.' },
    { tech: 'Zod 4', reason: 'One schema per write route that validates, trims and coerces the body before it reaches business logic.' },
    { tech: 'helmet, cors, express-rate-limit', reason: 'Security headers, an origin allow-list and throttling on the API and auth routes.' },
    { tech: 'Node test runner + mongodb-memory-server, Vitest + Testing Library', reason: 'Backend integration tests against a real in-memory MongoDB, and frontend component tests.' },
    { tech: 'Vercel, Render, MongoDB Atlas, GitHub Actions', reason: 'Frontend, API and database each on a free-tier host, with CI as the quality gate.' },
  ],

  architecture: {
    overview:
      'The React SPA on Vercel calls a JSON REST API under /api on Render through one fetch wrapper that attaches a Bearer token. Each request passes helmet, CORS, the JSON parser, the request logger, the rate limiter and the audit logger, then reaches a module router where authenticate → authorize(module, action) → validate(zodSchema) → controller → service → Mongoose model run in order. Every response has the same shape: { success, data } or { success: false, message, details? }.',
    layers: [
      { layer: '01 · Client', component: 'React 19 + Vite + Tailwind, Context providers', role: 'UI, routing, session restore, role-aware navigation' },
      { layer: '02 · Transport', component: 'HTTPS JSON + Authorization: Bearer <JWT>', role: 'services/api.js: error normalisation, 401 → logout' },
      { layer: '03 · API / Routing', component: 'Express 5, one router per module', role: 'URL mapping, per-route permission and validation' },
      { layer: '04 · Auth / Middleware', component: 'authenticate, authorize, validate, rateLimiter, audit, errorHandler', role: 'JWT verification, RBAC, Zod parsing, throttling, audit trail, uniform errors' },
      { layer: '05 · Business logic', component: 'services/**', role: 'Leave overlap, ≤100% allocation, PO state machine, payroll snapshots' },
      { layer: '06 · Database', component: 'MongoDB via Mongoose', role: 'Persistence, unique and compound indexes, TTL, aggregations' },
      { layer: '07 · Hosting & CI', component: 'Vercel · Render · Atlas · GitHub Actions', role: 'Deployment and tests on every PR' },
    ],
  },

  databaseDesign: {
    description:
      'Statuses that can be computed — “Overdue”, stock status, notifications — are derived at read time rather than stored, so they can never go stale. Human-readable codes such as PO-1012 come from an atomic counter, and unique and compound indexes match the real query patterns.',
    collections: [
      { name: 'User', purpose: 'Login accounts linked to a role', fields: [] },
      { name: 'Role', purpose: 'Configurable permission sets (7 modules × 4 actions)', fields: [] },
      { name: 'Employee', purpose: 'HR directory and salary inputs', fields: [] },
      { name: 'Attendance', purpose: 'One record per employee per day', fields: [] },
      { name: 'Leave', purpose: 'Leave requests and approval decisions', fields: [] },
      { name: 'Payroll', purpose: 'Monthly salary runs with salary snapshots', fields: [] },
      { name: 'Transaction', purpose: 'Finance ledger entries', fields: [] },
      { name: 'Invoice', purpose: 'Payables and receivables in one collection', fields: [] },
      { name: 'Product', purpose: 'Inventory with derived stock status and demand inputs', fields: [] },
      { name: 'Vendor / PurchaseOrder', purpose: 'Suppliers and orders moving through a state machine', fields: [] },
      { name: 'Project / Assignment', purpose: 'Projects with milestones, and staff allocations', fields: [] },
      { name: 'Setting', purpose: 'Company-wide settings and integration toggles', fields: [] },
      { name: 'AuditLog', purpose: 'Who changed what, auto-expiring', fields: [] },
    ],
  },

  frontendArchitecture: {
    summary:
      'A React 19 SPA built with Vite and React Router 7, with nested routes under a PrivateRoute guard. Global state is three Contexts (Auth, Notifications, Confirm). Data goes through a thin fetch wrapper, a custom useFetch hook and one service file per module. Pages: Dashboard, My Profile, Finance (Ledger, Payables, Receivables, Reports), HR (Employees, Attendance, Leave, Payroll), Supply Chain (Inventory, Vendors, Purchase Orders, Forecasting), Projects (List, Detail, Resource Planning) and Settings (General, Integrations, Roles, Users, Audit Log).',
    keyPatterns: [
      'PrivateRoute shows a loading screen while the stored token is validated, then redirects to /login if needed',
      'Session restore via /auth/me, plus a silent refresh on tab focus (throttled to 60 s) so role changes apply without a reload',
      'Global 401 handler logs the user out when a token expires or is revoked',
      'Role-aware sidebar that hides modules the user cannot view (the server still enforces access)',
      'Custom hooks: useFetch (keeps previous data, cancels stale requests), useDebounce, usePage, useModal, useStackedTables',
      'Promise-based confirm dialog — await confirm({...}) — rendered as a bottom sheet instead of window.confirm',
      'Mobile-app UX: bottom tab bar, bottom sheets, tables that become labelled cards, safe-area insets, PWA manifest',
      'Client-side CSV export of the finance report',
    ],
  },

  backendArchitecture: {
    summary:
      'A layered Express 5 API: routes → controllers → services → models. Controllers are thin HTTP adapters and every business rule lives in the service layer. On startup the server connects to MongoDB, seeds the default roles, then starts listening.',
    keyPatterns: [
      'Declarative middleware chain per route: authenticate, authorize("hr", "edit"), validate(schema), controller',
      'Central error handler with an AppError class: duplicate keys → 409, validation and cast errors → 400, 5xx details hidden',
      'Zod validation replaces req.body with the parsed, trimmed and coerced value',
      'Factory functions (createInvoiceService / Controller / Routes) — one implementation serves payables and receivables',
      'Atomic conditional updates for workflow transitions: findOneAndUpdate({ _id, status: current })',
      'Derived state instead of stored flags (Overdue, stock status, notifications)',
      'Non-blocking audit logging on res.on("finish")',
      'Fail-fast config: the server refuses to start in production without its required settings',
      'Backup and restore scripts that refuse to overwrite existing data by accident',
    ],
  },

  apiDesign: [
    {
      method: 'POST',
      endpoint: '/api/auth/login',
      description: 'Log in and receive a JWT (rate-limited)',
      auth: false,
      bodySample: '{ "email": "admin@example.com", "password": "********" }',
      responseSample:
        '{ "success": true, "data": { "user": { "id": "665f1c…a1", "name": "Asha Rao", "role": { "name": "Admin" } }, "token": "eyJhbGciOiJIUzI1NiIs…" } }',
    },
    {
      method: 'POST',
      endpoint: '/api/hr/leave',
      description: 'Create a leave request — rejects overlapping dates [hr.create]',
      auth: true,
      bodySample: '{ "employeeId": "665f2a…b2", "type": "Sick Leave", "from": "2026-11-03", "to": "2026-11-04", "reason": "Fever" }',
      responseSample: '{ "success": true, "data": { "leave": { "code": "LV-1007", "days": 2, "status": "Pending" } } }',
    },
    {
      method: 'PATCH',
      endpoint: '/api/supply-chain/purchase-orders/:id/status',
      description: 'Move an order through its state machine [supplyChain.edit]',
      auth: true,
      bodySample: '{ "status": "Ordered" }',
      responseSample:
        '{ "success": true, "data": { "order": { "code": "PO-1012", "status": "Ordered", "amount": 45000 } } }\n// invalid: 409 "A Delivered order cannot be moved to Cancelled"',
    },
    {
      method: 'PUT',
      endpoint: '/api/projects/resources/assign',
      description: 'Allocate an employee to a project — total capped at 100% [projects.edit]',
      auth: true,
      bodySample: '{ "employeeId": "665f2a…b2", "projectId": "665f4d…d4", "allocation": 60 }',
      responseSample: '400 { "success": false, "message": "Ravi Kumar is already 50% allocated to other projects, so at most 50% is left" }',
    },
  ],

  authAndSecurity: {
    approach:
      'Stateless signed JWT sessions sent as a Bearer header. The user and role are re-loaded on every request, so deactivation and permission changes take effect immediately, and a password change revokes every other session through a token version.',
    measures: [
      'bcrypt password hashing; the hash is never returned by the API',
      'Timing-safe login: compares against a dummy hash for unknown emails, with a generic error message',
      'Signing algorithm pinned on verification; instant token revocation via a token version',
      'Server-side RBAC on every module route; the Admin role’s permissions cannot be edited',
      'Ownership scoping: /me routes resolve the employee from the signed-in account, never from the request body',
      'Separation of duties: you cannot approve your own leave or a request you entered (except Admins)',
      'Lock-out protection: you cannot deactivate yourself or change your own role, and one active Admin must always remain',
      'Registration closes after the first (Admin) account',
      'Security headers, a CORS allow-list, request size limits and strict queries',
      'Rate limiting on the whole API, with stricter limits on sign-in and password routes',
      'Zod validation on every write: strict dates, rounded money values and id checks',
      'Search input regex-escaped before building $regex queries',
      'Audit log of every create / update / delete without request bodies, auto-expiring after a year',
      'Referential protection: employees with history and vendors with orders are set Inactive instead of deleted',
    ],
  },

  implementationDecisions: [
    {
      title: 'Derive “Overdue”, stock status and notifications at read time',
      rationale: 'Derived values can never go stale, so there is no cron job or status-sync code to maintain.',
      alternativeConsidered: 'A scheduled job that flips statuses, plus a stored Notification collection.',
    },
    {
      title: 'Permissions as a module × action matrix, re-read on every request',
      rationale: 'Admins can create custom roles like “HR Staff”, and changes apply instantly without waiting for tokens to expire.',
      alternativeConsidered: 'Hard-coded role names in routes, or permissions embedded in the JWT (faster, but stale until expiry).',
    },
    {
      title: 'One Invoice collection with a kind field, built from factory functions',
      rationale: 'Payables and receivables differ only in direction, so one service, controller and router serve both.',
      alternativeConsidered: 'Separate Payable and Receivable models, controllers and routes.',
    },
    {
      title: 'Link a login to its HR record by matching email',
      rationale: 'HR only has to add the employee with the same work email, keeping admin accounts and HR data decoupled.',
      alternativeConsidered: 'An employee ObjectId reference on User, set when the account is created.',
    },
    {
      title: 'Atomic conditional updates for workflow transitions',
      rationale: 'Two simultaneous requests can never both approve a leave, pay an invoice twice or skip a purchase-order state.',
      alternativeConsidered: 'Read-check-write (race-prone) or multi-document transactions.',
    },
  ],

  challengesAndDebugging: [
    {
      issue: 'Deep links returned 404 on Vercel',
      symptom: 'Navigating inside the app worked, but refreshing /hr/leave or opening a shared link showed Vercel’s 404 page.',
      investigation: 'Client-side routes don’t exist as files on a static host, so the server had nothing to serve for those paths.',
      resolution: 'Added a vercel.json rewrite that sends every path to index.html so React Router handles it.',
    },
    {
      issue: 'People could approve their own leave',
      symptom: 'A manager with hr.edit could approve a request for themselves, or one they had just entered for someone else.',
      investigation: 'The permission check only asked “can this role edit HR?”, not “should this person decide this request?”.',
      resolution:
        'decisionBlockedReason() in the leave service blocks those cases with a 403, and the list endpoint returns canDecide / blockedReason per row so the UI disables the button and explains why.',
    },
    {
      issue: 'Wide data tables were unusable on phones',
      symptom: 'Horizontal scrolling and unreadable columns on mobile.',
      investigation: 'Rewriting every table as cards would have duplicated a lot of markup.',
      resolution:
        'A useStackedTables hook uses a MutationObserver to copy each column header into the cells’ data-label, so CSS can render rows as labelled cards — without causing observer loops.',
    },
    {
      issue: 'Wiring Vercel, Render and Atlas together',
      symptom: 'Blocked cross-origin requests, and every visitor looked like the same IP to the rate limiter and audit log behind Render’s proxy.',
      investigation: 'Traced to the CORS origin list and Express not trusting the proxy’s forwarded headers.',
      resolution: 'An explicit CORS allow-list from environment config, and trust proxy enabled in production so the real client IP is used.',
    },
  ],

  performanceConsiderations: [
    'Server-side pagination (default 50, max 200) on every large list, with hard caps on the rest',
    'Unique and compound indexes matched to real query patterns, e.g. { kind, dueDate } and { employee, month }',
    'Parallel queries with Promise.all in list, dashboard and notification services',
    'Aggregation pipelines for totals and monthly reports instead of loading documents into Node',
    'Projections: the project list excludes embedded milestones, and populate selects only needed fields',
    'Dashboard and notifications only query modules the role can view',
    'Audit logging runs after the response is sent, adding no latency',
    'Frontend: 300 ms debounced search, no-flicker refetches, 2-minute notification polling, visibility-aware session refresh',
  ],

  lessonsLearned: [
    'Enforce security on the server — hiding a menu item is only a convenience.',
    'Model the data and business rules first (state machines, invariants like ≤100% allocation), then build screens.',
    'Derived values beat stored flags whenever they are cheap to compute — there is nothing to keep in sync.',
    'An integration test suite against in-memory MongoDB plus CI on every PR made refactoring and hardening safe — 120 tests in total.',
    'Deploying across separate hosts has its own problems: SPA rewrites, CORS, proxy IPs and cold starts.',
  ],

  futureImprovements: [
    'Email delivery: forgot-password, notification emails and weekly reports',
    'Real third-party integrations and multi-factor authentication',
    'Multi-tenancy, Redis caching, file storage and charts on the dashboard',
    'ML-based demand forecasting and multi-currency support',
    'Route-level code splitting and an offline service worker for the PWA',
  ],
}
