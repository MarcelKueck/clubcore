# ClubCore - Development Roadmap

**Version:** 2.1.1  
**Last Updated:** November 28, 2025  
**Total Tasks:** 243  
**Status Legend:** `[ ]` Not Started | `[~]` In Progress | `[x]` Completed | `[!]` Blocked

---

## Overview

ClubCore is a sport department management platform, starting with competitive gymnastics. This roadmap contains all development tasks organized by phase and sprint.

**Development Workflow:**
1. AI agent reads task and acceptance criteria
2. AI implements the task
3. Human reviews and tests against acceptance criteria
4. Human marks task complete `[x]`
5. Commit to git with conventional commit message

---

## Phase 1: Foundation (Weeks 1-4)

### Sprint 1.1: Project Setup (Week 1)

#### 1.1.1 Initialize Next.js Project
- [ ] Create Next.js 15 project with App Router
- **Acceptance Criteria:**
  - `npx create-next-app@latest` with TypeScript, ESLint, Tailwind
  - App Router enabled
  - `src/` directory structure
  - Runs on `npm run dev` without errors

#### 1.1.2 Configure TypeScript Strict Mode
- [ ] Enable strict TypeScript configuration
- **Acceptance Criteria:**
  - `tsconfig.json` has `"strict": true`
  - `"noUncheckedIndexedAccess": true`
  - `"noImplicitReturns": true`
  - No TypeScript errors on build

#### 1.1.3 Set Up ESLint and Prettier
- [ ] Configure linting and formatting
- **Acceptance Criteria:**
  - `.eslintrc.json` extends Next.js config
  - `.prettierrc` with consistent settings
  - `npm run lint` passes
  - Pre-commit hook with Husky (optional)

#### 1.1.4 Install and Configure Tailwind CSS
- [ ] Set up Tailwind with custom theme
- **Acceptance Criteria:**
  - `tailwind.config.ts` with custom colors (primary, secondary)
  - CSS variables for theme colors
  - Dark mode support (class-based)
  - Font configured (Inter or similar)

#### 1.1.5 Install shadcn/ui Components
- [ ] Set up shadcn/ui component library
- **Acceptance Criteria:**
  - `npx shadcn-ui@latest init` completed
  - `components.json` configured
  - Button, Input, Card components installed
  - Components render correctly

#### 1.1.6 Set Up Prisma with PostgreSQL
- [ ] Initialize Prisma ORM
- **Acceptance Criteria:**
  - `prisma/schema.prisma` created
  - PostgreSQL connection string in `.env`
  - `npx prisma generate` works
  - `npx prisma db push` creates tables

#### 1.1.7 Create Core Database Models
- [ ] Implement User, Club, ClubMembership models
- **Acceptance Criteria:**
  - Models match schema.md specification
  - All enums defined
  - Indexes created
  - Relations properly configured

#### 1.1.8 Create Profile Models
- [ ] Implement AthleteProfile, TrainerProfile models
- **Acceptance Criteria:**
  - Models match schema.md
  - Linked to ClubMembership
  - All fields with correct types

#### 1.1.9 Create Training Models
- [ ] Implement TrainingGroup, RecurringTraining, TrainingSession models
- **Acceptance Criteria:**
  - Models match schema.md
  - Proper relations to Club
  - Date/time fields correctly typed

#### 1.1.10 Create Attendance and Notes Models
- [ ] Implement AttendanceRecord, SessionNote models
- **Acceptance Criteria:**
  - AttendanceStatus enum with all statuses
  - Unique constraint on session+athlete
  - Relations to sessions and athletes

#### 1.1.11 Create AI-Related Models
- [ ] Implement AIInsight, TrainingSuggestion models
- **Acceptance Criteria:**
  - JSON fields for structured data
  - Proper indexes for queries
  - Linked to sessions and athletes

#### 1.1.12 Create Remaining Models
- [ ] Implement Competition, Document, Announcement, Notification, WaitlistEntry, Subscription, TrainerHours models
- **Acceptance Criteria:**
  - All models from schema.md implemented
  - All enums defined
  - Migration runs successfully

#### 1.1.13 Create Database Seed Script
- [ ] Implement seed data for development
- **Acceptance Criteria:**
  - Creates demo club "SV Esting"
  - Creates test users (owner, trainer, athlete, parent)
  - Creates sample groups and sessions
  - `npx prisma db seed` works

#### 1.1.14 Set Up Environment Variables
- [ ] Configure environment variables
- **Acceptance Criteria:**
  - `.env.example` with all required vars
  - `.env.local` in `.gitignore`
  - Zod schema for env validation
  - App fails gracefully if vars missing

#### 1.1.15 Create Project Documentation
- [ ] Set up README and docs
- **Acceptance Criteria:**
  - `README.md` with setup instructions
  - `docs/` folder structure
  - Contributing guidelines
  - License file

#### 1.1.16 Install and Configure next-intl
- [ ] Set up internationalization framework
- **Acceptance Criteria:**
  - `next-intl` installed and configured
  - Locale config with `de` (default) and `en`
  - Middleware for locale detection
  - `[locale]` segment in app router

#### 1.1.17 Create i18n Configuration
- [ ] Set up i18n config files
- **Acceptance Criteria:**
  - `src/i18n/config.ts` with locales, formats
  - `src/i18n/request.ts` for server components
  - `src/i18n/navigation.ts` for localized links
  - Date/time/number format configs per locale

#### 1.1.18 Create Base Translation Files
- [ ] Set up translation file structure
- **Acceptance Criteria:**
  - `messages/de/common.json` with shared strings
  - `messages/en/common.json` with shared strings
  - `messages/de/errors.json` with error messages
  - `messages/en/errors.json` with error messages
  - Message loader configured

#### 1.1.19 Create Language Switcher Component
- [ ] Build language switcher UI
- **Acceptance Criteria:**
  - Dropdown with flag + language name
  - Switches locale without page reload
  - Persists preference in cookie
  - Works on all pages

#### 1.1.20 Create Sport Terminology System
- [ ] Implement sport-specific terminology
- **Acceptance Criteria:**
  - `lib/i18n/sport-terminology.ts` with type definitions
  - Gymnastics terminology for de/en
  - `useSportTerminology` hook
  - Apparatus, categories, status terms

---

### Sprint 1.2: Authentication System (Week 2)

#### 1.2.1 Install and Configure NextAuth.js v5
- [ ] Set up NextAuth with credentials provider
- **Acceptance Criteria:**
  - `auth.ts` configuration file
  - Session strategy: JWT
  - Prisma adapter connected
  - Auth routes at `/api/auth/*`

#### 1.2.2 Create User Registration API
- [ ] Implement POST `/api/auth/register`
- **Acceptance Criteria:**
  - Zod validation for input
  - Password hashing with bcrypt (12 rounds)
  - Unique email enforcement
  - Returns user object (no password)
  - Sends verification email

#### 1.2.3 Create Registration Page UI
- [ ] Build registration form
- **Acceptance Criteria:**
  - Form at `/register`
  - Email, password, firstName, lastName fields
  - Client-side validation
  - Error display
  - Success redirect to email verification notice

#### 1.2.4 Create Login API
- [ ] Implement POST `/api/auth/login`
- **Acceptance Criteria:**
  - Credential verification
  - Failed login tracking (lock after 5 attempts)
  - Session creation
  - Returns user with memberships

#### 1.2.5 Create Login Page UI
- [ ] Build login form
- **Acceptance Criteria:**
  - Form at `/login`
  - Email, password fields
  - "Remember me" checkbox
  - "Forgot password" link
  - Error display
  - Redirect to dashboard on success

#### 1.2.6 Implement Email Verification
- [ ] Create email verification flow
- **Acceptance Criteria:**
  - Verification token generation
  - Email sent via Resend
  - Verification endpoint
  - User.emailVerified updated on success

#### 1.2.7 Create Forgot Password API
- [ ] Implement password reset request
- **Acceptance Criteria:**
  - POST `/api/auth/forgot-password`
  - Generates reset token
  - Sends email with reset link
  - Token expires in 1 hour

#### 1.2.8 Create Reset Password Page
- [ ] Build password reset form
- **Acceptance Criteria:**
  - Page at `/reset-password?token=...`
  - New password + confirm fields
  - Token validation
  - Password update on success
  - Redirect to login

#### 1.2.9 Implement Magic Link Authentication
- [ ] Create passwordless login option
- **Acceptance Criteria:**
  - POST `/api/auth/magic-link`
  - Sends login link via email
  - Link logs user in directly
  - Token expires in 15 minutes

#### 1.2.10 Create Logout Functionality
- [ ] Implement logout
- **Acceptance Criteria:**
  - POST `/api/auth/logout`
  - Session destroyed
  - Cookies cleared
  - Redirect to home page

#### 1.2.11 Create Auth Middleware
- [ ] Protect routes requiring authentication
- **Acceptance Criteria:**
  - Middleware checks session
  - Redirects unauthenticated to login
  - Preserves return URL
  - Works with App Router

#### 1.2.12 Create Session Context Provider
- [ ] Implement client-side session access
- **Acceptance Criteria:**
  - React context for session
  - `useSession` hook
  - Loading state handling
  - Auto-refresh on focus

#### 1.2.13 Implement Rate Limiting
- [ ] Add rate limiting to auth endpoints
- **Acceptance Criteria:**
  - 5 requests/minute for auth endpoints
  - IP-based limiting
  - Returns 429 with retry-after header
  - Logged for monitoring

---

### Sprint 1.3: Department-First Multi-Tenant Foundation (Week 3)

#### 1.3.1 Create Tenant Middleware
- [ ] Extract tenant from subdomain
- **Acceptance Criteria:**
  - Middleware parses `{slug}.clubcore.ai`
  - Supports both department slugs (`svesting-turnen`) and club slugs (`svesting`)
  - Sets tenant context in request (departmentId or clubId)
  - Returns 404 for invalid slugs
  - Handles `www` and root domain (marketing site)

#### 1.3.2 Create Department Creation API
- [ ] Implement POST `/api/departments`
- **Acceptance Criteria:**
  - Creates standalone department with globally unique slug
  - Creator becomes ADMIN (DepartmentMembership)
  - Creates FREE tier subscription automatically
  - Validates slug uniqueness (global)
  - Validates slug format (3-50 chars, lowercase alphanumeric + hyphens)

#### 1.3.3 Create Department CRUD Endpoints
- [ ] Implement GET/PATCH/DELETE `/api/departments/:departmentId`
- **Acceptance Criteria:**
  - GET: Returns department with subscription info and stats
  - PATCH: Updates department settings (ADMIN only)
  - DELETE: Soft-deletes department (ADMIN only, requires confirmation)
  - Validates user has department access

#### 1.3.4 Create Department Membership System
- [ ] Implement department-level memberships
- **Acceptance Criteria:**
  - DepartmentMembership with roles (ADMIN, TRAINER, ATHLETE, PARENT)
  - ADMIN role has full department control including billing
  - Users can have different roles in different departments
  - AthleteProfile/TrainerProfile linked to DepartmentMembership
  - API: `/api/departments/:id/members`

#### 1.3.5 Create Department Onboarding Flow
- [ ] Build department setup wizard
- **Acceptance Criteria:**
  - Multi-step form
  - Step 1: Department name, slug, sport selection
  - Step 2: Contact info (optional)
  - Step 3: First trainer profile
  - Step 4: First training group
  - Redirect to dashboard on completion

#### 1.3.6 Implement Role-Based Authorization
- [ ] Create permission checking utilities
- **Acceptance Criteria:**
  - `hasDepartmentRole(user, department, role)` for ADMIN/TRAINER/ATHLETE
  - `hasClubRole(user, club, role)` for OWNER/ADMIN (Club Pro)
  - `requireDepartmentRole` middleware for department routes
  - `requireClubRole` middleware for club routes (Club Pro)
  - Club ADMIN/OWNER can access all linked departments

#### 1.3.7 Create Permission Matrix
- [ ] Define role permissions
- **Acceptance Criteria:**
  - Department-level: ADMIN (all), TRAINER (sessions, athletes), ATHLETE (own data), PARENT (linked child)
  - Club-level (Club Pro): OWNER (all + billing), ADMIN (all except billing)
  - Documented in code comments

#### 1.3.8 Create Member Invitation System
- [ ] Implement invite flow
- **Acceptance Criteria:**
  - POST `/api/departments/:id/members/invite` for department roles
  - POST `/api/clubs/:id/members/invite` for club admin roles (Club Pro)
  - Sends invitation email
  - Creates pending membership

#### 1.3.9 Create Invitation Accept Flow
- [ ] Handle invitation acceptance
- **Acceptance Criteria:**
  - Token-based acceptance
  - Creates user if new
  - Activates membership (DepartmentMembership or ClubMembership)
  - Redirects to appropriate dashboard

#### 1.3.10 Create Department Settings Page
- [ ] Build department settings UI
- **Acceptance Criteria:**
  - Page at `/settings` (department context from subdomain)
  - Edit name, description, logo
  - Contact information
  - ADMIN only

#### 1.3.11 Create Club Settings Page (Club Pro)
- [ ] Build club settings UI
- **Acceptance Criteria:**
  - Page at `/club/settings` (only for consolidated clubs)
  - Edit name, description, logo
  - Manage linked departments
  - OWNER/ADMIN only

#### 1.3.12 Implement Department Logo Upload
- [ ] Add logo upload functionality
- **Acceptance Criteria:**
  - Image upload to Hetzner Object Storage
  - Max 2MB, jpg/png only
  - Resize to 200x200
  - Updates department.logoUrl

#### 1.3.13 Create Member Management Page
- [ ] Build member list UI
- **Acceptance Criteria:**
  - List department members with roles
  - Role editing (ADMIN only)
  - Invite new members
  - For Club Pro: show cross-department view

#### 1.3.14 Create Club Consolidation Flow
- [ ] Build flow to consolidate departments into a club
- **Acceptance Criteria:**
  - Page at `/upgrade/club-pro`
  - Select existing departments to consolidate
  - Create new club entity
  - Link selected departments to club
  - Initiate Club Pro subscription

---

### Sprint 1.4: Core UI Components (Week 4)

#### 1.4.1 Create App Layout
- [ ] Build main application layout
- **Acceptance Criteria:**
  - Sidebar navigation
  - Header with user menu
  - Mobile responsive
  - Club switcher (if multiple)

#### 1.4.2 Create Dashboard Page
- [ ] Build club dashboard
- **Acceptance Criteria:**
  - Today's sessions widget
  - Recent announcements
  - Quick actions
  - Upcoming competitions

#### 1.4.3 Create Navigation Component
- [ ] Build sidebar navigation
- **Acceptance Criteria:**
  - Links based on user role
  - Active state highlighting
  - Collapsible on mobile
  - Icons for each section

#### 1.4.4 Create Data Table Component
- [ ] Build reusable data table
- **Acceptance Criteria:**
  - Sortable columns
  - Pagination
  - Row selection
  - Loading state
  - Empty state

#### 1.4.5 Create Modal Component
- [ ] Build modal/dialog system
- **Acceptance Criteria:**
  - Accessible (focus trap, escape key)
  - Multiple sizes
  - Header, body, footer slots
  - Close button

#### 1.4.6 Create Form Components
- [ ] Build form primitives
- **Acceptance Criteria:**
  - Form wrapper with react-hook-form
  - Input, Select, Checkbox, Radio
  - DatePicker, TimePicker
  - Error messages
  - Loading submit state

#### 1.4.7 Create Toast Notification System
- [ ] Implement toast notifications
- **Acceptance Criteria:**
  - Success, error, warning, info variants
  - Auto-dismiss (configurable)
  - Stackable
  - Position configurable

#### 1.4.8 Create Loading States
- [ ] Build loading components
- **Acceptance Criteria:**
  - Spinner component
  - Skeleton loaders
  - Full-page loading
  - Button loading state

#### 1.4.9 Create Empty States
- [ ] Build empty state components
- **Acceptance Criteria:**
  - Icon + message + action pattern
  - Customizable per context
  - Consistent styling

#### 1.4.10 Create Error Boundary
- [ ] Implement error handling UI
- **Acceptance Criteria:**
  - Catches React errors
  - Shows friendly message
  - "Try again" action
  - Reports to Sentry

---

## Phase 2: Core Features (Weeks 5-8)

### Sprint 2.1: Athlete Management (Week 5)

#### 2.1.1 Create Athletes List API
- [ ] Implement GET `/api/clubs/:id/athletes`
- **Acceptance Criteria:**
  - Returns paginated athletes
  - Includes group memberships
  - Filter by group, search
  - Sorted by name

#### 2.1.2 Create Athletes List Page
- [ ] Build athletes list UI
- **Acceptance Criteria:**
  - Data table with athletes
  - Search and filter
  - Click to view details
  - "Add Athlete" button

#### 2.1.3 Create Athlete Detail API
- [ ] Implement GET `/api/clubs/:id/athletes/:athleteId`
- **Acceptance Criteria:**
  - Returns full athlete profile
  - Includes recent attendance
  - Includes recent insights
  - Includes groups

#### 2.1.4 Create Athlete Detail Page
- [ ] Build athlete profile UI
- **Acceptance Criteria:**
  - Profile header with photo
  - Tab: Overview
  - Tab: Attendance history
  - Tab: Insights/Progress
  - Tab: Competitions

#### 2.1.5 Create Add Athlete API
- [ ] Implement POST `/api/clubs/:id/athletes`
- **Acceptance Criteria:**
  - Creates AthleteProfile
  - Creates or links User
  - Assigns to groups
  - Sends invite if email provided

#### 2.1.6 Create Add Athlete Form
- [ ] Build athlete creation UI
- **Acceptance Criteria:**
  - All profile fields
  - Group selection (multi)
  - Parent information
  - Emergency contact

#### 2.1.7 Create Edit Athlete API
- [ ] Implement PATCH `/api/clubs/:id/athletes/:athleteId`
- **Acceptance Criteria:**
  - Partial update support
  - Permission check
  - Audit logging

#### 2.1.8 Create Edit Athlete Form
- [ ] Build athlete edit UI
- **Acceptance Criteria:**
  - Pre-filled form
  - Same fields as create
  - Cancel/save actions

#### 2.1.9 Implement Parent Linking
- [ ] Create parent-athlete connection
- **Acceptance Criteria:**
  - Invite parent by email
  - Parent accepts and links
  - Parent sees athlete data
  - Parent receives notifications

#### 2.1.10 Create Athlete Import
- [ ] Build CSV import for athletes
- **Acceptance Criteria:**
  - Upload CSV file
  - Column mapping
  - Validation and preview
  - Batch creation

#### 2.1.11 Create Athletes Translation Files
- [ ] Add athlete module translations
- **Acceptance Criteria:**
  - `messages/de/athletes.json` complete
  - `messages/en/athletes.json` complete
  - All field labels, messages, errors translated
  - Sport terminology integrated

---

### Sprint 2.2: Training Groups (Week 6)

#### 2.2.1 Create Groups List API
- [ ] Implement GET `/api/clubs/:id/groups`
- **Acceptance Criteria:**
  - Returns all groups
  - Includes athlete count
  - Includes trainer assignments

#### 2.2.2 Create Groups List Page
- [ ] Build groups list UI
- **Acceptance Criteria:**
  - Card view of groups
  - Color coding
  - Athlete count badge
  - Click to view details

#### 2.2.3 Create Group Detail API
- [ ] Implement GET `/api/clubs/:id/groups/:groupId`
- **Acceptance Criteria:**
  - Group details
  - List of athletes
  - List of trainers
  - Recurring schedule

#### 2.2.4 Create Group Detail Page
- [ ] Build group detail UI
- **Acceptance Criteria:**
  - Group info header
  - Athletes tab
  - Schedule tab
  - Sessions tab

#### 2.2.5 Create Add Group API
- [ ] Implement POST `/api/clubs/:id/groups`
- **Acceptance Criteria:**
  - Creates TrainingGroup
  - Assigns trainers
  - Sets category

#### 2.2.6 Create Add Group Form
- [ ] Build group creation UI
- **Acceptance Criteria:**
  - Name, description
  - Category selection
  - Color picker
  - Trainer assignment

#### 2.2.7 Create Recurring Training API
- [ ] Implement recurring schedule endpoints
- **Acceptance Criteria:**
  - CRUD for RecurringTraining
  - Day of week selection
  - Time range
  - Validity period

#### 2.2.8 Create Schedule Editor
- [ ] Build recurring schedule UI
- **Acceptance Criteria:**
  - Week view
  - Add/edit/delete slots
  - Location per slot
  - Validity dates

#### 2.2.9 Create Session Generation
- [ ] Implement session generation from recurring
- **Acceptance Criteria:**
  - POST `/api/clubs/:id/groups/:groupId/recurring/:id/generate`
  - Date range selection
  - Skip specific dates
  - Preview before creation

#### 2.2.10 Implement Athlete-Group Assignment
- [ ] Create athlete assignment UI
- **Acceptance Criteria:**
  - Add athletes to group
  - Remove athletes
  - Set primary group
  - Bulk operations

#### 2.2.11 Create Groups Translation Files
- [ ] Add groups module translations
- **Acceptance Criteria:**
  - `messages/de/groups.json` complete
  - `messages/en/groups.json` complete
  - Recurring schedule terminology
  - Category names per locale

---

### Sprint 2.3: Training Sessions (Week 7)

#### 2.3.1 Create Sessions List API
- [ ] Implement GET `/api/clubs/:id/sessions`
- **Acceptance Criteria:**
  - Paginated sessions
  - Filter by group, date range
  - Include attendance summary

#### 2.3.2 Create Sessions Calendar View
- [ ] Build calendar UI
- **Acceptance Criteria:**
  - Month, week, day views
  - Color by group
  - Click to view/edit
  - Mobile responsive

#### 2.3.3 Create Sessions List View
- [ ] Build list view UI
- **Acceptance Criteria:**
  - Table of sessions
  - Filter and search
  - Status indicators
  - Batch actions

#### 2.3.4 Create Session Detail API
- [ ] Implement GET `/api/clubs/:id/sessions/:sessionId`
- **Acceptance Criteria:**
  - Session details
  - Attendance records
  - Session notes
  - AI suggestion if exists

#### 2.3.5 Create Session Detail Page
- [ ] Build session detail UI
- **Acceptance Criteria:**
  - Session info
  - Attendance marking
  - Notes section
  - AI suggestion display

#### 2.3.6 Create Add Session API
- [ ] Implement POST `/api/clubs/:id/sessions`
- **Acceptance Criteria:**
  - Creates TrainingSession
  - Validates time range
  - Checks for conflicts

#### 2.3.7 Create Add Session Form
- [ ] Build session creation UI
- **Acceptance Criteria:**
  - Group selection
  - Date/time pickers
  - Location
  - Focus areas

#### 2.3.8 Create Cancel Session API
- [ ] Implement session cancellation
- **Acceptance Criteria:**
  - POST `/api/clubs/:id/sessions/:id/cancel`
  - Reason required
  - Optional member notification
  - Status update

#### 2.3.9 Create Cancel Session UI
- [ ] Build cancellation flow
- **Acceptance Criteria:**
  - Confirmation dialog
  - Reason input
  - Notification checkbox
  - Success message

#### 2.3.10 Implement Session Copy
- [ ] Create session duplication
- **Acceptance Criteria:**
  - Copy to new date
  - Copy all details
  - "Repeat session" action

#### 2.3.11 Create Sessions Translation Files
- [ ] Add sessions module translations
- **Acceptance Criteria:**
  - `messages/de/sessions.json` complete
  - `messages/en/sessions.json` complete
  - Status, attendance status terms
  - Calendar view labels

---

### Sprint 2.4: Attendance Tracking (Week 8)

#### 2.4.1 Create Attendance API
- [ ] Implement attendance endpoints
- **Acceptance Criteria:**
  - GET attendance for session
  - POST batch attendance
  - PATCH individual attendance

#### 2.4.2 Create Attendance Marking UI
- [ ] Build attendance interface
- **Acceptance Criteria:**
  - List of athletes
  - Status buttons (present/absent/excused/late)
  - Quick "all present" action
  - Notes per athlete

#### 2.4.3 Create Mobile Attendance View
- [ ] Optimize for mobile
- **Acceptance Criteria:**
  - Touch-friendly buttons
  - Swipe actions
  - Offline capability
  - Quick notes

#### 2.4.4 Create Attendance History API
- [ ] Implement history endpoint
- **Acceptance Criteria:**
  - GET athlete attendance history
  - Filter by date range
  - Include session details

#### 2.4.5 Create Attendance History View
- [ ] Build history UI
- **Acceptance Criteria:**
  - Timeline or calendar view
  - Filter by status
  - Export to CSV

#### 2.4.6 Create Attendance Statistics
- [ ] Implement statistics calculation
- **Acceptance Criteria:**
  - Attendance rate per athlete
  - Group attendance rates
  - Trend over time

#### 2.4.7 Create Statistics Dashboard
- [ ] Build statistics UI
- **Acceptance Criteria:**
  - Charts (bar, line)
  - Period selection
  - Group/athlete toggle

#### 2.4.8 Implement Attendance Notifications
- [ ] Send notifications for unexcused absences
- **Acceptance Criteria:**
  - Email to parent (configurable)
  - Threshold setting (e.g., 3 in a row)
  - Notification history

---

## Phase 3: AI Features (Weeks 9-12)

### Sprint 3.1: Session Notes & Insight Extraction (Week 9)

#### 3.1.1 Create Session Notes API
- [ ] Implement notes endpoints
- **Acceptance Criteria:**
  - POST create note
  - GET notes for session
  - PATCH update note
  - DELETE note

#### 3.1.2 Create Session Notes UI
- [ ] Build notes interface
- **Acceptance Criteria:**
  - Rich text editor (basic)
  - Private/public toggle
  - Timestamp display
  - Trainer attribution

#### 3.1.3 Set Up Anthropic API Integration
- [ ] Configure Claude API client
- **Acceptance Criteria:**
  - API key configuration
  - Client wrapper with types
  - Error handling
  - Logging

#### 3.1.4 Create Insight Extraction Service
- [ ] Implement extraction logic
- **Acceptance Criteria:**
  - Prompt construction
  - API call
  - Response parsing
  - Validation

#### 3.1.5 Create Insight Extraction Endpoint
- [ ] Implement POST `/api/.../notes/:id/ai/extract`
- **Acceptance Criteria:**
  - Triggers extraction
  - Stores insights in DB
  - Returns insights
  - Rate limiting

#### 3.1.6 Create Insights Display UI
- [ ] Build insights visualization
- **Acceptance Criteria:**
  - Insight cards/badges on notes
  - Category icons
  - Athlete tagging
  - Confidence indicator

#### 3.1.7 Create Athlete Insights History
- [ ] Build insights timeline for athlete
- **Acceptance Criteria:**
  - Chronological list
  - Filter by category
  - Link to source note

#### 3.1.8 Implement Skill Matching
- [ ] Match insights to skills
- **Acceptance Criteria:**
  - Skill lookup from knowledge base
  - Fuzzy matching for German terms
  - Store skillId on insight

---

### Sprint 3.2: Training Suggestions (Week 10)

#### 3.2.1 Create Gymnastics Knowledge Base
- [ ] Build skill data files
- **Acceptance Criteria:**
  - Floor skills (20+)
  - Beam skills (15+)
  - Vault skills (10+)
  - Bars skills (15+)
  - Conditioning exercises

#### 3.2.2 Create Drill Library
- [ ] Build drill/exercise data
- **Acceptance Criteria:**
  - Warmup exercises
  - Skill-specific drills
  - Conditioning circuits
  - Flexibility routines

#### 3.2.3 Create Suggestion Generation Service
- [ ] Implement suggestion logic
- **Acceptance Criteria:**
  - Context gathering
  - Prompt construction
  - API call
  - Response parsing

#### 3.2.4 Create Suggestion Generation Endpoint
- [ ] Implement POST `/api/.../sessions/:id/ai/suggest`
- **Acceptance Criteria:**
  - Gathers context
  - Calls AI service
  - Stores suggestion
  - Returns result

#### 3.2.5 Create Suggestion Display UI
- [ ] Build suggestion visualization
- **Acceptance Criteria:**
  - Session plan display
  - Individual focus cards
  - Expandable sections
  - Print/export option

#### 3.2.6 Create Suggestion Feedback UI
- [ ] Build feedback mechanism
- **Acceptance Criteria:**
  - "Was this used?" toggle
  - 1-5 rating
  - Text feedback
  - Stored for improvement

#### 3.2.7 Implement Rate Limiting for AI
- [ ] Add AI-specific rate limits
- **Acceptance Criteria:**
  - Free: 20/day
  - Pro: 200/day
  - Clear error messages
  - Upgrade prompt

#### 3.2.8 Create AI Usage Dashboard
- [ ] Build usage tracking UI
- **Acceptance Criteria:**
  - Usage count display
  - Remaining quota
  - History of generations

#### 3.2.9 Create AI Translation Files
- [ ] Add AI module translations
- **Acceptance Criteria:**
  - `messages/de/ai.json` complete
  - `messages/en/ai.json` complete
  - Suggestion section labels
  - Insight categories, confidence levels

---

### Sprint 3.3: Skill Progression (Week 11)

#### 3.3.1 Create Skill Progress Model
- [ ] Implement skill tracking
- **Acceptance Criteria:**
  - Link athletes to skills
  - Progress levels (learning, acquired, mastered)
  - Date tracking

#### 3.3.2 Create Skill Progress API
- [ ] Implement progress endpoints
- **Acceptance Criteria:**
  - GET athlete skills
  - POST add skill progress
  - PATCH update level

#### 3.3.3 Create Skill Tree Visualization
- [ ] Build skill tree UI
- **Acceptance Criteria:**
  - Visual skill tree
  - Prerequisites shown
  - Progress indicators
  - Click for details

#### 3.3.4 Create Progress Update UI
- [ ] Build skill update interface
- **Acceptance Criteria:**
  - Select skill
  - Set progress level
  - Add notes
  - Link to session

#### 3.3.5 Implement Auto-Progress from Insights
- [ ] Suggest progress updates from AI insights
- **Acceptance Criteria:**
  - When insight indicates achievement
  - Suggest skill level update
  - Trainer confirms

#### 3.3.6 Create Progress Reports
- [ ] Build progress report generation
- **Acceptance Criteria:**
  - PDF report per athlete
  - Skills learned in period
  - Areas of focus
  - Parent-friendly language

---

### Sprint 3.4: AI Polish & Optimization (Week 12)

#### 3.4.1 Optimize Prompt Templates
- [ ] Refine prompts for better output
- **Acceptance Criteria:**
  - Test with real notes
  - Improve accuracy
  - Reduce hallucination
  - Consistent output format

#### 3.4.2 Implement Caching for AI Context
- [ ] Cache frequent data lookups
- **Acceptance Criteria:**
  - Cache skill knowledge base
  - Cache recent insights
  - Invalidation strategy

#### 3.4.3 Add AI Error Handling
- [ ] Robust error handling
- **Acceptance Criteria:**
  - Graceful degradation
  - Retry logic
  - User-friendly errors
  - Fallback behavior

#### 3.4.4 Create AI Audit Logging
- [ ] Log all AI operations
- **Acceptance Criteria:**
  - Input/output tokens
  - Duration
  - Success/failure
  - User and club

#### 3.4.5 Implement AI Cost Tracking
- [ ] Track AI API costs
- **Acceptance Criteria:**
  - Cost per request
  - Daily/monthly totals
  - Alerts for thresholds

---

## Phase 4: Extended Features (Weeks 13-16)

### Sprint 4.1: Competitions (Week 13)

#### 4.1.1 Create Competition API
- [ ] Implement CRUD endpoints
- **Acceptance Criteria:**
  - Create, read, update, delete
  - All fields from schema
  - Validation

#### 4.1.2 Create Competitions List Page
- [ ] Build competitions list UI
- **Acceptance Criteria:**
  - Upcoming/past tabs
  - Filter by type
  - Quick add button

#### 4.1.3 Create Competition Detail Page
- [ ] Build competition detail UI
- **Acceptance Criteria:**
  - Event information
  - Registered athletes
  - Results (if completed)

#### 4.1.4 Create Add Competition Form
- [ ] Build competition creation UI
- **Acceptance Criteria:**
  - All fields
  - Date/time pickers
  - Location with map link

#### 4.1.5 Create Registration Management
- [ ] Build athlete registration
- **Acceptance Criteria:**
  - Add/remove athletes
  - Check capacity
  - Deadline enforcement

#### 4.1.6 Create Results Entry UI
- [ ] Build results input
- **Acceptance Criteria:**
  - Per apparatus (gymnastics)
  - Score and placement
  - Notes field

#### 4.1.7 Create Results Display
- [ ] Build results visualization
- **Acceptance Criteria:**
  - Sortable by score/placement
  - Medal indicators
  - Export to PDF

---

### Sprint 4.2: Documents & Announcements (Week 14)

#### 4.2.1 Set Up Hetzner Object Storage
- [ ] Configure S3-compatible storage
- **Acceptance Criteria:**
  - Bucket created
  - Access keys configured
  - CORS settings
  - CDN (optional)

#### 4.2.2 Create Document Upload API
- [ ] Implement file upload
- **Acceptance Criteria:**
  - Multipart upload
  - File validation
  - Size limit (10MB)
  - Virus scanning (optional)

#### 4.2.3 Create Documents List Page
- [ ] Build documents list UI
- **Acceptance Criteria:**
  - List view with icons
  - Filter by category
  - Search
  - Sort options

#### 4.2.4 Create Document Upload UI
- [ ] Build upload interface
- **Acceptance Criteria:**
  - Drag and drop
  - Progress indicator
  - Title/description
  - Category selection

#### 4.2.5 Create Document Viewer
- [ ] Build document preview
- **Acceptance Criteria:**
  - PDF viewer
  - Image viewer
  - Download fallback

#### 4.2.6 Create Announcements API
- [ ] Implement announcement endpoints
- **Acceptance Criteria:**
  - CRUD operations
  - Scheduling
  - Targeting

#### 4.2.7 Create Announcements List Page
- [ ] Build announcements list
- **Acceptance Criteria:**
  - List view
  - Priority indicators
  - Draft/published status

#### 4.2.8 Create Announcement Editor
- [ ] Build announcement creation
- **Acceptance Criteria:**
  - Title and content
  - Rich text (basic)
  - Priority selection
  - Target selection

#### 4.2.9 Create Announcement Display
- [ ] Build announcement view
- **Acceptance Criteria:**
  - On dashboard
  - Full view page
  - Read tracking

---

### Sprint 4.3: Trainer Hours & Billing (Week 15)

#### 4.3.1 Create Trainer Hours API
- [ ] Implement hours tracking
- **Acceptance Criteria:**
  - Log hours endpoint
  - List hours endpoint
  - Approval workflow

#### 4.3.2 Create Hours Logging UI
- [ ] Build hours entry interface
- **Acceptance Criteria:**
  - Date, start, end time
  - Activity type
  - Notes
  - Quick entry from session

#### 4.3.3 Create Hours Summary Page
- [ ] Build summary view
- **Acceptance Criteria:**
  - Monthly summary
  - By trainer view
  - Approval status
  - Export to CSV

#### 4.3.4 Create Hours Approval UI
- [ ] Build approval workflow
- **Acceptance Criteria:**
  - Pending hours list
  - Approve/reject actions
  - Bulk approval

#### 4.3.5 Set Up Stripe Integration
- [ ] Configure Stripe
- **Acceptance Criteria:**
  - Stripe account connected
  - Products created
  - Webhook configured

#### 4.3.6 Create Checkout Flow
- [ ] Implement subscription checkout
- **Acceptance Criteria:**
  - Stripe Checkout session
  - Redirect to Stripe
  - Success/cancel handling

#### 4.3.7 Create Subscription Management
- [ ] Build subscription UI
- **Acceptance Criteria:**
  - Current plan display
  - Upgrade/downgrade
  - Billing portal link

#### 4.3.8 Implement Stripe Webhooks
- [ ] Handle Stripe events
- **Acceptance Criteria:**
  - subscription.updated
  - subscription.deleted
  - invoice.payment_failed
  - Status updates

#### 4.3.9 Create Feature Gating
- [ ] Implement Pro feature checks
- **Acceptance Criteria:**
  - Check subscription status
  - Show upgrade prompts
  - Graceful limits

---

### Sprint 4.4: Waitlist & Trials (Week 16)

#### 4.4.1 Create Waitlist API
- [ ] Implement waitlist endpoints
- **Acceptance Criteria:**
  - Add to waitlist (public)
  - List waitlist (admin)
  - Update status

#### 4.4.2 Create Public Waitlist Form
- [ ] Build public signup form
- **Acceptance Criteria:**
  - On public site
  - All required fields
  - Confirmation message

#### 4.4.3 Create Waitlist Management UI
- [ ] Build admin interface
- **Acceptance Criteria:**
  - List with filters
  - Status updates
  - Contact actions

#### 4.4.4 Create Trial Session Flow
- [ ] Implement trial scheduling
- **Acceptance Criteria:**
  - Schedule trial date
  - Assign to session
  - Track attendance

#### 4.4.5 Create Conversion Flow
- [ ] Convert waitlist to member
- **Acceptance Criteria:**
  - Create athlete from waitlist
  - Send invitation
  - Update waitlist status

#### 4.4.6 Create Email Notifications
- [ ] Implement email system
- **Acceptance Criteria:**
  - Session reminders
  - Cancellation notices
  - Announcement emails
  - Template system

#### 4.4.7 Create Notification Preferences
- [ ] Build notification settings
- **Acceptance Criteria:**
  - Per-type toggles
  - Email/push options
  - Saved to profile

#### 4.4.8 Implement Push Notifications
- [ ] Add web push support
- **Acceptance Criteria:**
  - Service worker
  - Permission request
  - Notification display
  - Click handling

#### 4.4.9 Create Email Translation Files
- [ ] Add email template translations
- **Acceptance Criteria:**
  - `messages/de/emails.json` complete
  - `messages/en/emails.json` complete
  - All transactional emails covered
  - Variable interpolation working

#### 4.4.10 Create Remaining Translation Files
- [ ] Add translations for remaining modules
- **Acceptance Criteria:**
  - `competitions.json` for de/en
  - `documents.json` for de/en
  - `settings.json` for de/en
  - `auth.json` for de/en

---

## Phase 5: Polish & Launch (Weeks 17-20)

### Sprint 5.1: PWA & Mobile (Week 17)

#### 5.1.1 Create Web App Manifest
- [ ] Configure PWA manifest
- **Acceptance Criteria:**
  - name, short_name
  - Icons (all sizes)
  - Theme color
  - Display: standalone

#### 5.1.2 Implement Service Worker
- [ ] Create service worker
- **Acceptance Criteria:**
  - Cache static assets
  - Offline fallback page
  - Cache API responses

#### 5.1.3 Add Offline Support
- [ ] Handle offline mode
- **Acceptance Criteria:**
  - Show cached data
  - Queue actions for sync
  - Offline indicator

#### 5.1.4 Optimize Mobile UI
- [ ] Polish mobile experience
- **Acceptance Criteria:**
  - Touch targets 44px+
  - Swipe gestures
  - Bottom navigation
  - No horizontal scroll

#### 5.1.5 Create Install Prompt
- [ ] Add "Add to Home Screen"
- **Acceptance Criteria:**
  - Custom install banner
  - Track installations
  - Dismiss option

---

### Sprint 5.2: Performance & Security (Week 18)

#### 5.2.1 Implement Image Optimization
- [ ] Optimize images
- **Acceptance Criteria:**
  - Next.js Image component
  - WebP format
  - Lazy loading
  - Blur placeholders

#### 5.2.2 Add Database Query Optimization
- [ ] Optimize Prisma queries
- **Acceptance Criteria:**
  - Include only needed fields
  - Proper pagination
  - Index usage verified

#### 5.2.3 Implement Caching Strategy
- [ ] Add caching layers
- **Acceptance Criteria:**
  - Redis for sessions
  - API response caching
  - Static generation where possible

#### 5.2.4 Security Audit
- [ ] Perform security review
- **Acceptance Criteria:**
  - OWASP checklist
  - Dependency audit
  - Penetration testing
  - Fix critical issues

#### 5.2.5 Set Up Sentry
- [ ] Configure error tracking
- **Acceptance Criteria:**
  - Sentry SDK installed
  - Error boundaries connected
  - Source maps uploaded
  - Alerts configured

#### 5.2.6 Set Up PostHog
- [ ] Configure analytics
- **Acceptance Criteria:**
  - PostHog installed (EU)
  - Key events tracked
  - Feature flags ready
  - Dashboard created

---

### Sprint 5.3: Testing & QA (Week 19)

#### 5.3.1 Write Unit Tests
- [ ] Add unit test coverage
- **Acceptance Criteria:**
  - 70% coverage for lib/
  - All utility functions tested
  - Vitest/Jest configured

#### 5.3.2 Write Integration Tests
- [ ] Add API integration tests
- **Acceptance Criteria:**
  - All API routes tested
  - Auth flows tested
  - Database isolation

#### 5.3.3 Write E2E Tests
- [ ] Add Playwright E2E tests
- **Acceptance Criteria:**
  - Auth flow
  - Athlete CRUD
  - Session management
  - Attendance marking

#### 5.3.4 Create Test Data Fixtures
- [ ] Build test data generators
- **Acceptance Criteria:**
  - Factory functions
  - Realistic data
  - Cleanup scripts

#### 5.3.5 Perform UAT
- [ ] User acceptance testing
- **Acceptance Criteria:**
  - Test with SV Esting
  - Document feedback
  - Fix critical issues

---

### Sprint 5.4: Documentation & Launch (Week 20)

#### 5.4.1 Create User Documentation
- [ ] Write help articles
- **Acceptance Criteria:**
  - Getting started guide
  - Feature documentation
  - FAQ
  - Video tutorials

#### 5.4.2 Create Admin Documentation
- [ ] Write admin guides
- **Acceptance Criteria:**
  - Club setup guide
  - Member management
  - Billing guide

#### 5.4.3 Set Up Production Environment
- [ ] Configure production
- **Acceptance Criteria:**
  - Hetzner VPS provisioned
  - SSL certificates
  - Database backup
  - Monitoring

#### 5.4.4 Create Deployment Pipeline
- [ ] Set up CI/CD
- **Acceptance Criteria:**
  - GitHub Actions
  - Automated tests
  - Automated deployment
  - Rollback capability

#### 5.4.5 Launch Marketing Site
- [ ] Deploy marketing site
- **Acceptance Criteria:**
  - Landing page
  - Features page
  - Pricing page
  - Contact form

#### 5.4.6 Soft Launch
- [ ] Launch to initial users
- **Acceptance Criteria:**
  - SV Esting onboarded
  - Monitoring active
  - Support channel ready

---

## Summary

| Phase                      | Sprints | Tasks   | Status          |
| -------------------------- | ------- | ------- | --------------- |
| Phase 1: Foundation        | 4       | 64      | In Progress     |
| Phase 2: Core Features     | 4       | 51      | Not Started     |
| Phase 3: AI Features       | 4       | 43      | Not Started     |
| Phase 4: Extended Features | 4       | 53      | Not Started     |
| Phase 5: Polish & Launch   | 4       | 32      | Not Started     |
| **Total**                  | **20**  | **243** | **0% Complete** |

---

## Related Documents

| Document                       | Purpose              |
| ------------------------------ | -------------------- |
| [plan.md](./plan.md)           | Product overview     |
| [schema.md](./schema.md)       | Database schema      |
| [api.md](./api.md)             | API specifications   |
| [ai-spec.md](./ai-spec.md)     | AI features          |
| [i18n-spec.md](./i18n-spec.md) | Internationalization |