# ClubCore Documentation

This folder contains the complete product and development documentation for ClubCore, an AI-enhanced **sport department management** platform.

## What is ClubCore?

ClubCore is **not** a general club administration tool (like Vereinsplaner.de). We focus on what trainers and athletes actually need:

- **Training Management**: Sessions, attendance, scheduling
- **Athlete Development**: Skill progression, competition tracking
- **AI-Powered Insights**: Training suggestions based on session notes
- **Sport-Specific**: Built for gymnastics (and later, other sports)

We're building the best possible experience for **sport departments**, starting with competitive gymnastics in Germany.

## Key Architecture: Department-First

ClubCore uses a **department-first architecture** reflecting how German sports clubs actually operate:

- **Departments (Abteilungen)** are the primary tenant entity
- Each department can subscribe independently without club approval
- Departments can optionally consolidate under a **Club Pro** subscription for unified billing

```
STANDALONE (Default)              CONSOLIDATED (Club Pro)
────────────────────              ──────────────────────
svesting-turnen.clubcore.ai       svesting.clubcore.ai
├── Own subscription                ├── Club subscription (€79/mo)
├── Independent billing             ├── Turnabteilung
└── No club involvement             ├── Volleyballabteilung
                                    └── Cross-department features
```

## Document Structure

```
clubcore-docs/
├── README.md           # This file
├── plan.md             # Product vision, business model, architecture
├── schema.md           # Complete database schema (Prisma)
├── api.md              # API endpoints and contracts
├── ai-spec.md          # AI features specification
├── i18n-spec.md        # Internationalization architecture
├── roadmap.md          # Development tasks (243 tasks)
└── sport-configs/
    └── gymnastics.ts   # Gymnastics-specific configuration
```

## Document Purposes

| Document          | Purpose                                                                                | Primary Audience             |
| ----------------- | -------------------------------------------------------------------------------------- | ---------------------------- |
| **plan.md**       | High-level product vision, business model, competitive analysis, architecture overview | Product owners, stakeholders |
| **schema.md**     | Complete Prisma database schema with all models, enums, and relationships              | Developers, AI agents        |
| **api.md**        | All API endpoints with request/response formats, validation, and examples              | Developers, AI agents        |
| **ai-spec.md**    | AI training suggestions architecture, prompts, knowledge base structure                | Developers, AI agents        |
| **i18n-spec.md**  | Multi-language support, translation files, locale handling                             | Developers, AI agents        |
| **roadmap.md**    | All 239 development tasks with acceptance criteria organized by sprint                 | Developers, AI agents        |
| **gymnastics.ts** | Sport-specific configuration for gymnastics (terminology, categories, apparatus)       | Developers                   |

## Development Workflow

This documentation is designed for AI-assisted development:

1. **AI agent reads** relevant documentation files for context
2. **AI identifies** next uncompleted task from `roadmap.md`
3. **AI implements** the task following specifications
4. **Human reviews** and tests against acceptance criteria
5. **Human marks** task complete `[x]` in `roadmap.md`
6. **Commit** to git with conventional commit message

### Task Status Legend

| Symbol | Status      |
| ------ | ----------- |
| `[ ]`  | Not started |
| `[~]`  | In progress |
| `[x]`  | Completed   |
| `[!]`  | Blocked     |

## Quick Start for AI Agents

When starting development on a task:

1. Read `plan.md` for overall context
2. Read `schema.md` for database models
3. Read `api.md` for API specifications
4. Read `roadmap.md` to find your specific task
5. For AI features, also read `ai-spec.md`
6. For UI/translations, also read `i18n-spec.md`

## Technology Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Prisma 7, PostgreSQL 16
- **Auth**: NextAuth.js v5
- **AI**: Anthropic Claude API
- **Hosting**: Hetzner Cloud (GDPR-compliant, EU)

## Version History

| Version | Date       | Changes                                              |
| ------- | ---------- | ---------------------------------------------------- |
| 2.1.1   | 2025-11-28 | Clarified positioning as sport department management |
| 2.1.0   | 2025-11-28 | Department-first architecture                        |
| 2.0.0   | 2025-11-27 | Restructured into multi-file format                  |
| 1.2.0   | 2025-11-27 | Initial comprehensive plan                           |

## Contact

For questions about this documentation, contact the development team.