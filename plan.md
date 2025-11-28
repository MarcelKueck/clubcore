# ClubCore - Product Plan

**Version:** 2.1.1  
**Last Updated:** November 28, 2025  
**Status:** Development Phase 1

---

## 1. Executive Summary

ClubCore is an AI-enhanced SaaS platform for **sport department management**. Unlike general club administration software, ClubCore focuses on the unique needs of individual sport departments (Abteilungen) - starting with competitive gymnastics in Germany.

**Core Value Proposition:** Transform trainer feedback into intelligent, evidence-based training recommendations using AI that understands sport-specific skill progressions, common struggles, and proven solutions.

**Target Market:** Sport departments within German clubs, initially focusing on competitive gymnastics departments (Turnabteilungen) with 20-200 athletes.

**Business Model:** Department-first SaaS with Free tier (50 athletes, 3 trainers, 5 groups) and Pro tier (€29/month per department). Optional Club subscription (€79/month) for organizations with multiple departments.

---

## 2. Product Vision

### 2.1 Problem Statement

Sport department trainers, especially in youth competitive sports, face several challenges:

1. **Fragmented Tools**: Attendance is tracked on paper, communication via WhatsApp, schedules in spreadsheets, and athlete progress in trainers' heads
2. **No Systematic Knowledge Transfer**: When trainers leave, years of athlete knowledge leaves with them
3. **Limited Time for Planning**: Trainers spend more time on administration than on developing quality training plans
4. **Generic Software**: Existing solutions are either general club management (wrong focus) or too complex (enterprise sports management)

### 2.2 Solution

ClubCore provides **sport-specific department management**:

1. **Tailored for Your Sport**: Deep integration with gymnastics (and later, other sports) - apparatus, skill progressions, competition formats
2. **AI Training Assistant**: Transforms session notes into structured insights and actionable training suggestions
3. **Knowledge Preservation**: All athlete observations and progress are captured and searchable
4. **Sport-Specific Intelligence**: AI understands gymnastics deeply - skill progressions, common struggles, effective drills

### 2.3 What ClubCore Is NOT

ClubCore is **not** a general club administration tool. We don't focus on:
- Club-wide membership dues and billing
- Facility booking across the entire club
- Board meeting minutes and club governance
- Multi-department financial reporting

These features may come later, but our core focus is making each sport department run smoothly with sport-specific tools.

### 2.4 Unique Differentiators

| Feature                  | ClubCore                              | Club Management Software | Enterprise Sports     |
| ------------------------ | ------------------------------------- | ------------------------ | --------------------- |
| AI Training Suggestions  | ✅ Context-aware, sport-specific       | ❌ None                   | ❌ None                |
| Sport-Specific Focus     | ✅ Deep (apparatus, skills, drills)    | ❌ Generic only           | ⚠️ Configurable        |
| Target User              | ✅ Trainers & Athletes                 | ⚠️ Club administrators    | ⚠️ Sports directors    |
| German Market Focus      | ✅ GDPR-native, German terminology     | ✅ Often German           | ⚠️ Often US-focused    |
| Complexity               | ✅ Simple, trainer-friendly            | ⚠️ Admin-focused          | ❌ Enterprise complex  |
| Pricing                  | ✅ €29/month per department            | ⚠️ Per club               | ❌ Enterprise pricing  |

---

## 3. Target Users & Personas

### 3.1 Primary Personas

**Trainer Tanja (Head Trainer)** - PRIMARY USER
- Age: 35-45
- Role: Leads competitive group, trains 3-4 times/week
- Pain: Spends 2+ hours weekly on admin, struggles to track 20+ athletes' progress
- Goal: More time coaching, less time on paperwork
- Tech: Comfortable with smartphone apps, uses WhatsApp daily

**Abteilungsleiter Alex (Department Head)**
- Age: 40-55
- Role: Manages the sport department, coordinates trainers
- Pain: No overview of department activities, struggles with trainer coordination
- Goal: Streamlined department operations, happy trainers
- Tech: Uses email, prefers simple interfaces

**Parent Petra**
- Age: 35-50
- Role: Parent of young athlete
- Pain: Misses schedule changes, doesn't know child's progress
- Goal: Stay informed without being overwhelmed
- Tech: Uses WhatsApp, checks email sporadically

**Athlete Anton** (Secondary)
- Age: 14-25
- Role: Competitive athlete
- Pain: Doesn't know training schedule, forgets competition dates
- Goal: See schedule, track own progress
- Tech: Mobile-native, uses apps daily

### 3.2 Role Hierarchy

```
Department Admin (Abteilungsleiter)
    └── Trainer
        └── Athlete
            └── Parent (linked to Athlete)

Optional Club Level (when multiple departments):
Club Owner (Inhaber)
    └── Club Admin
        └── Department Admin
```

**Department-First Approach:** In German sports clubs, departments (Abteilungen) typically have their own budgets and autonomy. A gymnastics department can adopt ClubCore independently without requiring approval from the club board. This reflects the real organizational structure where department heads make software decisions for their section.

**Role Stacking:** Users can hold multiple roles simultaneously. A department admin can also be a trainer and even an athlete in a masters group. The system handles this via role arrays on membership models.

---

## 4. Business Model

### 4.1 Department-First Philosophy

In German sports clubs, each department (Abteilung) typically has:
- Its own budget allocation from the main club
- Autonomy to make software purchasing decisions
- Independent leadership (Abteilungsleiter)

ClubCore embraces this structure by allowing departments to subscribe independently. No club-level approval is required - if the gymnastics department wants to use ClubCore, they simply sign up.

### 4.2 Pricing Tiers

**Free Tier (per department)**
- Up to 50 athletes
- Up to 3 trainers
- Up to 5 training groups
- Basic AI suggestions (10/month)
- Core features only
- ClubCore branding

**Department Pro - €29/month (annual: €290/year)**
- Unlimited athletes
- Unlimited trainers
- Unlimited groups
- Full AI suggestions
- All features unlocked
- Department branding (logo)
- Priority support

**Club Pro - €79/month (annual: €790/year)**
- Everything in Department Pro
- Unlimited departments
- Cross-department reporting
- Club-wide announcements
- Unified billing
- Bulk member management
- 15% savings vs. 3+ separate department subscriptions

### 4.3 Upgrade Path

```
Scenario: SV Esting adoption journey

Month 1: Gymnastics department signs up (Free tier)
         └── Department slug: svesting-turnen.clubcore.ai

Month 3: Gymnastics upgrades to Pro (€29/month)
         └── AI features, unlimited athletes

Month 6: Volleyball sees success, joins
         └── svesting-volleyball.clubcore.ai (Free tier)
         └── Departments operate independently

Month 9: Volleyball upgrades to Pro (€29/month)
         └── Now paying €58/month total

Month 12: Club board notices value, consolidates
         └── Upgrades to Club Pro (€79/month)
         └── svesting.clubcore.ai (unified)
         └── All departments included
         └── Saves €21/month, gets cross-department features
```

### 4.4 Revenue Projections

Conservative estimate (Year 1):
- 50 departments × €290/year = €14,500 ARR (department subscriptions)
- 10 clubs × €790/year = €7,900 ARR (club subscriptions)
- Target: 100 paying departments + 20 club subscriptions by end of Year 1

### 4.5 Cost Structure

| Item                   | Monthly Cost           |
| ---------------------- | ---------------------- |
| Hetzner VPS (CX31)     | €15                    |
| Hetzner Object Storage | ~€5                    |
| Anthropic API          | ~€50-200 (usage-based) |
| Resend Email           | €20                    |
| Domain & Misc          | €5                     |
| **Total**              | **~€100-250/month**    |

Break-even: 4 paying departments

---

## 5. High-Level Architecture

### 5.1 Technology Stack

| Layer        | Technology               | Rationale                           |
| ------------ | ------------------------ | ----------------------------------- |
| Frontend     | Next.js 15 (App Router)  | Server components, excellent DX     |
| UI Framework | Tailwind CSS + shadcn/ui | Fast development, consistent design |
| Language     | TypeScript (strict)      | Type safety, better DX              |
| Backend      | Next.js API Routes       | Unified codebase                    |
| Database     | PostgreSQL 16            | Robust, excellent for multi-tenant  |
| ORM          | Prisma 7                 | Type-safe queries, migrations       |
| Auth         | NextAuth.js v5           | Flexible, secure                    |
| AI           | Anthropic Claude API     | Best reasoning for complex tasks    |
| Email        | Resend                   | Simple API, EU processing           |
| Storage      | Hetzner Object Storage   | S3-compatible, GDPR-compliant       |
| Hosting      | Hetzner Cloud VPS        | EU data residency, cost-effective   |
| Monitoring   | Sentry + PostHog         | Errors + analytics (EU hosting)     |
| Payments     | Stripe                   | Industry standard                   |
| i18n         | next-intl                | Best for App Router, SSR support    |

### 5.2 Multi-Tenant Architecture

```
                    ┌─────────────────────────────────────────┐
                    │            clubcore.ai                   │
                    │         (Marketing Site)                 │
                    └─────────────────────────────────────────┘
                                      │
        ┌─────────────────────────────┼─────────────────────────────┐
        │                             │                             │
        │     DEPARTMENT-LEVEL        │       CLUB-LEVEL            │
        │     (Independent)           │       (Consolidated)        │
        │                             │                             │
┌───────▼───────┐ ┌───────▼───────┐   │   ┌───────▼───────┐
│ svesting      │ │ svesting      │   │   │ svesting      │
│ -turnen       │ │ -volleyball   │   │   │ .clubcore.ai  │
│ .clubcore.ai  │ │ .clubcore.ai  │   │   │ (Club Pro)    │
└───────────────┘ └───────────────┘   │   └───────────────┘
        │                             │           │
        │  Each department has        │   Club contains all
        │  own subscription           │   departments unified
        │                             │           │
        └─────────────────────────────┼───────────┘
                                      ▼
                    ┌─────────────────────────────────────────┐
                    │          Shared Database                 │
                    │   (Row-level isolation via departmentId) │
                    └─────────────────────────────────────────┘
```

**Department-First Tenancy:**
- Departments can register independently: `{club-slug}-{department-slug}.clubcore.ai`
- Each department is a standalone tenant with its own subscription
- Row-level data isolation via `departmentId` on all department-scoped tables
- Middleware extracts tenant from subdomain and injects into request context

**Optional Club Consolidation:**
- When a club upgrades to Club Pro, departments merge under `{club-slug}.clubcore.ai`
- Existing department URLs redirect to the unified club URL
- All data is preserved, just organizationally linked
- Cross-department features become available (unified reporting, announcements)

### 5.3 Department-First Architecture

Departments can operate independently or under a club umbrella:

```
INDEPENDENT DEPARTMENTS (Default)
──────────────────────────────────
SportDepartment (SV Esting - Turnabteilung)
├── slug: svesting-turnen.clubcore.ai
├── subscription: Department Pro (€29/month)
├── DepartmentMembership (Marcel) → roles: [ADMIN, TRAINER]
├── DepartmentMembership (Lisa) → roles: [ATHLETE]
└── TrainingGroups, Sessions, Competitions...

SportDepartment (SV Esting - Volleyball)
├── slug: svesting-volleyball.clubcore.ai
├── subscription: Free tier
├── DepartmentMembership (Max) → roles: [ADMIN]
└── TrainingGroups, Sessions, Competitions...

Note: These departments are completely independent.
      No shared data, no shared billing.


CONSOLIDATED CLUB (Optional Upgrade)
────────────────────────────────────
Club (SV Esting)
├── slug: svesting.clubcore.ai
├── subscription: Club Pro (€79/month)
├── ClubMembership (Vorstand Viktor) → roles: [OWNER]
├── ClubMembership (Marcel) → roles: [ADMIN]
│
├── SportDepartment (Turnabteilung) → sportId: gymnastics
│   ├── DepartmentMembership (Marcel) → roles: [ADMIN, TRAINER]
│   ├── DepartmentMembership (Lisa) → roles: [ATHLETE]
│   └── TrainingGroups, Sessions, Competitions...
│
└── SportDepartment (Volleyballabteilung) → sportId: volleyball
    ├── DepartmentMembership (Marcel) → roles: [TRAINER, ATHLETE]
    └── TrainingGroups, Sessions, Competitions...

Note: Club Pro unlocks cross-department features.
```

**Role Hierarchy:**

| Level      | Roles         | Scope                                           |
| ---------- | ------------- | ----------------------------------------------- |
| Club       | OWNER, ADMIN  | All departments, billing, settings (Club Pro)  |
| Department | ADMIN         | Full department control, billing (if standalone)|
| Department | TRAINER       | Manage sessions, attendance, AI features        |
| Department | ATHLETE       | View own data, mark attendance                  |
| Department | PARENT        | View linked athlete's data                      |

**Benefits:**
- Departments can adopt independently without club approval
- Each department has its own subscription and billing
- Sport-specific features tailored to each department's needs
- Optional consolidation when multiple departments want shared billing
- Cross-department features for Club Pro subscribers

### 5.4 PWA Architecture

ClubCore is a Progressive Web App (PWA) for cross-platform access:

- **App Manifest**: Enables "Add to Home Screen"
- **Service Worker**: Offline caching of critical pages
- **Push Notifications**: Via Web Push API (optional feature)
- **Responsive**: Mobile-first design, works on all screen sizes

### 5.5 Security Architecture

| Aspect             | Implementation                                  |
| ------------------ | ----------------------------------------------- |
| Authentication     | Email/password with bcrypt hashing, magic links |
| Session Management | JWT tokens with refresh rotation                |
| Authorization      | Role-based with permission matrix               |
| Data Isolation     | Row-level via clubId, enforced at query layer   |
| Input Validation   | Zod schemas on all API inputs                   |
| CSRF Protection    | Built-in Next.js protection                     |
| Rate Limiting      | Auth endpoints: 5/min, API: 100/min             |
| Secrets            | Environment variables, never in code            |

### 5.6 Internationalization (i18n)

ClubCore supports multiple languages with a scalable architecture:

| Aspect              | Implementation                            |
| ------------------- | ----------------------------------------- |
| Framework           | next-intl                                 |
| URL Structure       | Path-based: `/{locale}/...`               |
| Default Language    | German (de)                               |
| Supported Languages | German (de), English (en)                 |
| Sport Terminology   | Separate per sport, not just per language |
| Date/Time           | Locale-aware formatting                   |
| Email Templates     | Translated per user preference            |

**Adding new languages requires:**
1. Add locale to config
2. Create translation files
3. Add sport terminology
4. No code changes needed

---

## 6. GDPR Compliance

### 6.1 Data Residency

- All data stored in EU (Hetzner, Frankfurt)
- No data transfer outside EU
- All third-party services use EU processing (Resend, PostHog EU)

### 6.2 User Rights Implementation

| Right         | Implementation                       |
| ------------- | ------------------------------------ |
| Access        | Data export endpoint (JSON/CSV)      |
| Rectification | Self-service profile editing         |
| Erasure       | Account deletion with cascade        |
| Portability   | Standard export format               |
| Objection     | Opt-out for non-essential processing |

### 6.3 Consent Management

- Cookie consent banner (essential only by default)
- Separate consent for analytics
- Consent audit trail
- Easy withdrawal mechanism

### 6.4 Data Processing

- Data Processing Agreement (DPA) for Pro clubs
- Clear privacy policy in German
- Minor data handled with parent consent
- Retention: 2 years after last activity, then deletion

---

## 7. Competitive Landscape

### 7.1 Why We're Different

ClubCore is **not** competing with club management software. We're building **sport department software** - a different category:

| Aspect              | Club Management (Vereinsplaner) | Sport Department (ClubCore)      |
| ------------------- | ------------------------------- | -------------------------------- |
| Primary User        | Club administrator              | Trainer                          |
| Core Function       | Membership, dues, facilities    | Training, athletes, progression  |
| Sport Knowledge     | None (generic)                  | Deep (apparatus, skills, drills) |
| AI Features         | None                            | Training suggestions, insights   |
| Scope               | Entire club                     | Single department                |

### 7.2 Adjacent Solutions

| Solution         | What They Do                   | Why We're Different              |
| ---------------- | ------------------------------ | -------------------------------- |
| Vereinsplaner.de | Club administration            | We focus on training, not admin  |
| SportMember      | Team communication             | We add AI + sport-specific depth |
| TeamSnap         | Team scheduling                | We're German-first + AI-powered  |
| Sportlyzer       | Performance analytics          | We're simpler, trainer-focused   |
| Excel/WhatsApp   | Manual tracking                | We automate + add intelligence   |

### 7.3 ClubCore Positioning

**Positioning Statement:** ClubCore is the AI-powered training management platform for sport departments, starting with competitive gymnastics. We help trainers spend less time on admin and more time coaching.

**Key Differentiators:**
1. **Sport-Specific**: Built for gymnastics (skills, apparatus, competitions)
2. **AI-Powered**: Training suggestions based on session notes
3. **Trainer-First**: Designed for trainers, not administrators
4. **German-First**: GDPR-native, German terminology, local support

---

## 8. Feature Overview

Detailed specifications in separate documents:
- **schema.md**: Complete database schema
- **api.md**: API endpoints and contracts
- **roadmap.md**: Development tasks with acceptance criteria
- **ai-spec.md**: AI features specification

### 8.1 Core Features

| Feature                 | Free      | Pro | Description                                  |
| ----------------------- | --------- | --- | -------------------------------------------- |
| Athlete Management      | ✅         | ✅   | Profiles, parent linking, emergency contacts |
| Training Groups         | ✅ (5)     | ✅   | Group organization, recurring schedules      |
| Session Management      | ✅         | ✅   | Attendance, session notes, history           |
| AI Training Suggestions | ⚠️ Limited | ✅   | Context-aware recommendations                |
| Skill Progression       | ✅         | ✅   | Sport-specific skill tracking                |
| Competition Tracking    | ❌         | ✅   | Events, results, team composition            |
| Trainer Hours           | ❌         | ✅   | Time tracking, monthly summaries             |
| Document Management     | ❌         | ✅   | File storage, sharing, categories            |
| Trial/Waitlist          | ❌         | ✅   | Prospective athlete management               |
| Announcements           | ✅         | ✅   | Department-wide communications               |
| Email Notifications     | ✅         | ✅   | Automated alerts and reminders               |
| Custom Branding         | ❌         | ✅   | Department logo, colors                      |

### 8.2 Mobile Experience

- Touch-optimized attendance marking
- Quick session notes entry
- Push notifications for schedule changes
- Offline viewing of schedules (read-only)

---

## 9. Success Metrics

### 9.1 Product Metrics

| Metric                        | Target (Month 3) | Target (Month 12) |
| ----------------------------- | ---------------- | ----------------- |
| Registered Departments        | 20               | 100               |
| Paying Departments            | 5                | 30                |
| Monthly Active Trainers       | 50               | 300               |
| Sessions Logged/Week          | 100              | 1000              |
| AI Suggestions Generated/Week | 200              | 2000              |

### 9.2 Engagement Metrics

| Metric                     | Target         |
| -------------------------- | -------------- |
| Trainer Weekly Active Rate | > 60%          |
| Attendance Marking Rate    | > 90% sessions |
| Session Notes Rate         | > 50% sessions |
| AI Suggestion Acceptance   | > 40%          |

### 9.3 Business Metrics

| Metric                | Target |
| --------------------- | ------ |
| Free → Pro Conversion | > 10%  |
| Monthly Churn         | < 5%   |
| NPS                   | > 40   |
| CAC                   | < €50  |
| LTV                   | > €500 |

---

## 10. Development Workflow

### 10.1 AI-Assisted Development

ClubCore is developed using an AI agent (Claude Opus 4.5) in VS Code with human (Marcel) verification:

```
1. AI reads documentation for context
2. AI identifies next uncompleted task from roadmap.md
3. AI implements task
4. Human reviews and tests
5. Human marks task complete [x]
6. Commit to git
7. Repeat
```

### 10.2 Task Status Legend

| Symbol | Status      |
| ------ | ----------- |
| `[ ]`  | Not started |
| `[~]`  | In progress |
| `[x]`  | Completed   |
| `[!]`  | Blocked     |

### 10.3 Git Workflow

- Main branch: `main` (protected)
- Feature branches: `feature/{task-id}-{description}`
- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`

### 10.4 Testing Requirements

- Unit tests for utility functions and helpers
- Integration tests for API routes
- E2E tests for critical user flows (Playwright)
- Coverage target: 70% for core modules

---

## 11. Related Documents

| Document                           | Purpose                                            |
| ---------------------------------- | -------------------------------------------------- |
| [schema.md](./schema.md)           | Complete database schema with explanations         |
| [api.md](./api.md)                 | API endpoints, contracts, and examples             |
| [roadmap.md](./roadmap.md)         | Development tasks with acceptance criteria         |
| [ai-spec.md](./ai-spec.md)         | AI features specification and architecture         |
| [i18n-spec.md](./i18n-spec.md)     | Internationalization architecture and translations |
| [sport-configs/](./sport-configs/) | Sport-specific configuration files                 |

---

## 12. Changelog

| Version | Date       | Changes                                              |
| ------- | ---------- | ---------------------------------------------------- |
| 2.1.1   | 2025-11-28 | Clarified positioning as sport department management |
| 2.1.0   | 2025-11-28 | Department-first architecture, new pricing           |
| 2.0.0   | 2025-11-27 | Restructured into multi-file format                  |
| 1.2.0   | 2025-11-27 | Initial comprehensive plan                           |