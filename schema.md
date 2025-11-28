# ClubCore - Database Schema

**Version:** 2.1.1  
**Last Updated:** November 28, 2025  
**ORM:** Prisma 7  
**Database:** PostgreSQL 16

---

## 1. Schema Overview

ClubCore is a sport department management platform. The database is designed for department-first multi-tenant SaaS with the following principles:

1. **Department-First Tenancy**: Departments can operate independently with their own subscriptions
2. **Optional Club Consolidation**: Departments can later be linked under a club for unified billing
3. **Soft Deletes**: Critical data uses `deletedAt` for recovery and audit
4. **Timestamps**: All tables include `createdAt` and `updatedAt`
5. **UUIDs**: All primary keys use CUID for security and distribution

---

## 2. Entity Relationship Diagram

```
┌─────────────┐     ┌─────────────────┐     ┌─────────────┐
│    User     │────<│  ClubMembership │>────│    Club     │
└─────────────┘     │  (OWNER/ADMIN)  │     └─────────────┘
       │            └─────────────────┘            │
       │                                           │
       │            ┌─────────────────┐     ┌──────┴──────┐
       │            │  Department     │     │   Sport     │
       └───────────<│  Membership     │>────│ Department  │
                    │(TRAINER/ATHLETE)│     └─────────────┘
                    └─────────────────┘            │
                           │                       │
                     ┌─────┴─────┐                 │
                     │           │                 │
                     ▼           ▼                 │
            ┌──────────────┐ ┌──────────────┐      │
            │AthleteProfile│ │TrainerProfile│      │
            └──────────────┘ └──────────────┘      │
                     │                             │
                     ▼                             │
            ┌──────────────────┐                   │
            │  TrainingGroup   │◄──────────────────┤
            └──────────────────┘                   │
                     │                             │
                     ▼                             │
            ┌──────────────────┐                   │
            │ RecurringTraining│                   │
            └──────────────────┘                   │
                     │                             │
                     ▼                             │
            ┌──────────────────┐                   │
            │ TrainingSession  │◄──────────────────┤
            └──────────────────┘                   │
                     │                             │
           ┌─────────┴─────────┐                   │
           ▼                   ▼                   │
        ┌────────────┐  ┌─────────────┐            │
        │Attendance  │  │SessionNote  │            │
        │  Record    │  └─────────────┘            │
        └────────────┘         │                   │
                               ▼                   │
                       ┌─────────────┐             │
                       │  AIInsight  │             │
                       └─────────────┘             │
                                                   │
            ┌──────────────────┐                   │
            │   Competition    │◄──────────────────┘
            └──────────────────┘
                     │
                     ▼
            ┌──────────────────┐
            │CompetitionResult │
            └──────────────────┘
```

### 2.1 Department-First Architecture

ClubCore supports both independent departments and consolidated clubs:

```
INDEPENDENT DEPARTMENT (Default - Most Common)
──────────────────────────────────────────────
SportDepartment (SV Esting - Turnabteilung)
├── clubId: null (standalone)
├── slug: svesting-turnen
├── subscription: Own billing (Department Pro)
├── DepartmentMembership (Marcel) → roles: [ADMIN, TRAINER]
├── DepartmentMembership (Lisa) → roles: [ATHLETE]
└── TrainingGroups, Sessions, Competitions...


CONSOLIDATED CLUB (Optional Upgrade)
────────────────────────────────────
Club (SV Esting)
├── ClubMembership (Vorstand Viktor) → roles: [OWNER]
├── ClubMembership (Marcel) → roles: [ADMIN]
│
├── SportDepartment (Turnabteilung) → sportId: gymnastics
│   ├── clubId: links to Club (now under club umbrella)
│   ├── DepartmentMembership (Marcel) → roles: [ADMIN, TRAINER]
│   ├── DepartmentMembership (Lisa) → roles: [ATHLETE]
│   └── TrainingGroups, Sessions, Competitions...
│
└── SportDepartment (Volleyballabteilung) → sportId: volleyball
    ├── DepartmentMembership (Marcel) → roles: [TRAINER, ATHLETE]
    └── TrainingGroups, Sessions, Competitions...
```

**Key concepts:**
- **SportDepartment**: The primary tenant entity (can be standalone or under a club)
- **Club**: Optional organizational container for multiple departments (Club Pro)
- **DepartmentMembership**: Department-level roles (ADMIN, TRAINER, ATHLETE, PARENT)
- **ClubMembership**: Club-level roles (OWNER, ADMIN) - only for consolidated clubs

---

## 3. Complete Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================================
// ENUMS
// ============================================================================

/// Roles at the club (organization) level - only for consolidated clubs
enum ClubRole {
  OWNER     // Full access, can delete club, manage billing, add/remove departments
  ADMIN     // Manage all departments, members, settings (but not billing)
}

/// Roles at the sport department level
enum DepartmentRole {
  ADMIN     // Full department control, billing (if standalone), invite members
  TRAINER   // Manage athletes, sessions, groups within department
  ATHLETE   // View own data, mark attendance
  PARENT    // View linked athlete data
}

enum MembershipStatus {
  PENDING   // Invited, not yet accepted
  ACTIVE    // Full access
  SUSPENDED // Temporarily disabled
  INACTIVE  // Left club, data retained
}

enum Gender {
  MALE
  FEMALE
  OTHER
  PREFER_NOT_TO_SAY
}

enum AttendanceStatus {
  PRESENT
  ABSENT
  EXCUSED
  LATE
}

enum SessionStatus {
  SCHEDULED
  IN_PROGRESS
  COMPLETED
  CANCELLED
}

enum CompetitionType {
  INDIVIDUAL       // Einzelwettkampf
  TEAM            // Mannschaftswettkampf
  LEAGUE          // Ligawettkampf
  FRIENDLY        // Freundschaftswettkampf
  CHAMPIONSHIP    // Meisterschaft
}

enum DocumentCategory {
  GENERAL
  MEDICAL
  PERMISSION
  CERTIFICATE
  CONTRACT
  OTHER
}

enum SubscriptionStatus {
  TRIALING
  ACTIVE
  PAST_DUE
  CANCELLED
  UNPAID
}

enum AnnouncementPriority {
  LOW
  NORMAL
  HIGH
  URGENT
}

enum NotificationType {
  SESSION_REMINDER
  SESSION_CANCELLED
  ANNOUNCEMENT
  COMPETITION_REMINDER
  DOCUMENT_SHARED
  MEMBERSHIP_INVITE
  TRAINING_SUGGESTION
}

// ============================================================================
// CORE MODELS
// ============================================================================

/// User account - represents a person who can log in
model User {
  id                String    @id @default(cuid())
  email             String    @unique
  emailVerified     DateTime?
  passwordHash      String?   // Null for magic-link-only users
  firstName         String
  lastName          String
  avatarUrl         String?
  phone             String?
  locale            String    @default("de")
  timezone          String    @default("Europe/Berlin")
  
  // Auth
  lastLoginAt       DateTime?
  failedLoginAttempts Int     @default(0)
  lockedUntil       DateTime?
  
  // Settings
  emailNotifications Boolean  @default(true)
  pushNotifications  Boolean  @default(true)
  
  // Timestamps
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
  deletedAt         DateTime?
  
  // Relations
  memberships       ClubMembership[]        // Club-level admin memberships
  departmentMemberships DepartmentMembership[] // Sport-specific memberships
  createdClubs      Club[]           @relation("ClubCreator")
  createdDepartments SportDepartment[] @relation("DepartmentCreator")
  sessions          Session[]
  accounts          Account[]
  notifications     Notification[]
  
  @@index([email])
  @@index([deletedAt])
}

/// NextAuth.js Account for OAuth providers
model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@unique([provider, providerAccountId])
  @@index([userId])
}

/// NextAuth.js Session
model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
}

/// NextAuth.js Verification Token
model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime
  
  @@unique([identifier, token])
}

// ============================================================================
// CLUB & MEMBERSHIP
// ============================================================================

/// Sports club - optional container for multiple departments (Club Pro only)
/// Only created when departments consolidate under a single billing entity
model Club {
  id                String    @id @default(cuid())
  slug              String    @unique  // URL-friendly identifier: svesting
  name              String
  description       String?
  logoUrl           String?
  
  // Default locale for new members
  defaultLocale     String    @default("de")
  
  // Contact
  email             String?
  phone             String?
  website           String?
  
  // Address
  street            String?
  city              String?
  postalCode        String?
  country           String    @default("DE")
  
  // Settings
  settings          Json      @default("{}")  // Club-wide settings
  
  // Timestamps
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
  deletedAt         DateTime?
  
  // Creator
  createdById       String
  createdBy         User      @relation("ClubCreator", fields: [createdById], references: [id])
  
  // Club-level subscription (for Club Pro)
  subscription      Subscription?
  
  // Relations
  memberships       ClubMembership[]      // Club-level admin memberships
  departments       SportDepartment[]     // Linked departments
  announcements     Announcement[]        // Club-wide announcements
  documents         Document[]            // Club-wide documents
  
  @@index([slug])
  @@index([deletedAt])
}

/// Sport department - the primary tenant entity
/// Can operate independently (standalone) or under a club (consolidated)
model SportDepartment {
  id                String    @id @default(cuid())
  
  // Club link - NULL for standalone departments
  clubId            String?   // NULL = independent, has value = consolidated under club
  
  // Identification
  slug              String    @unique  // e.g., "svesting-turnen" (globally unique)
  name              String    // e.g., "SV Esting - Turnabteilung"
  shortName         String?   // e.g., "Turnabteilung" (for display when under club)
  description       String?
  logoUrl           String?
  
  // Sport configuration
  sportId           String    // "gymnastics", "volleyball", etc.
  
  // Contact (for standalone departments)
  email             String?
  phone             String?
  website           String?
  
  // Address
  street            String?
  city              String?
  postalCode        String?
  country           String    @default("DE")
  
  // Settings
  settings          Json      @default("{}")  // Department-specific settings
  features          String[]  @default([])    // Enabled features for this department
  defaultLocale     String    @default("de")
  
  // Status
  isActive          Boolean   @default(true)
  
  // Timestamps
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
  deletedAt         DateTime?
  
  // Creator
  createdById       String
  createdBy         User      @relation("DepartmentCreator", fields: [createdById], references: [id])
  
  // Department-level subscription (for standalone departments)
  // NULL if consolidated under a club with Club Pro
  subscription      Subscription? @relation("DepartmentSubscription")
  
  // Relations
  club              Club?     @relation(fields: [clubId], references: [id], onDelete: SetNull)
  
  memberships       DepartmentMembership[]
  trainingGroups    TrainingGroup[]
  trainingSessions  TrainingSession[]
  competitions      Competition[]
  waitlistEntries   WaitlistEntry[]
  announcements     Announcement[]  @relation("DepartmentAnnouncements")
  documents         Document[]      @relation("DepartmentDocuments")
  
  @@index([clubId])
  @@index([sportId])
  @@index([deletedAt])
}

/// Links users to clubs with administrative roles
/// For club-level access (OWNER, ADMIN)
model ClubMembership {
  id                String           @id @default(cuid())
  userId            String
  clubId            String
  
  // Club-level roles (OWNER, ADMIN only)
  roles             ClubRole[]
  status            MembershipStatus @default(PENDING)
  
  // Invitation
  invitedAt         DateTime         @default(now())
  invitedByUserId   String?
  acceptedAt        DateTime?
  
  // Timestamps
  createdAt         DateTime         @default(now())
  updatedAt         DateTime         @updatedAt
  
  // Relations
  user              User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  club              Club             @relation(fields: [clubId], references: [id], onDelete: Cascade)
  
  @@unique([userId, clubId])
  @@index([clubId])
  @@index([status])
}

/// Links users to sport departments with sport-specific roles
/// For department-level access (TRAINER, ATHLETE, PARENT)
model DepartmentMembership {
  id                String           @id @default(cuid())
  userId            String
  departmentId      String
  
  // Sport-specific roles (can have multiple: TRAINER + ATHLETE)
  roles             DepartmentRole[]
  status            MembershipStatus @default(PENDING)
  
  // Invitation
  invitedAt         DateTime         @default(now())
  invitedByUserId   String?
  acceptedAt        DateTime?
  
  // Timestamps
  createdAt         DateTime         @default(now())
  updatedAt         DateTime         @updatedAt
  
  // Relations
  user              User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  department        SportDepartment  @relation(fields: [departmentId], references: [id], onDelete: Cascade)
  
  // Role-specific profiles (created when role is assigned)
  athleteProfile    AthleteProfile?
  trainerProfile    TrainerProfile?
  
  @@unique([userId, departmentId])
  @@index([departmentId])
  @@index([status])
}

// ============================================================================
// PROFILES
// ============================================================================

/// Athlete-specific profile data
/// Created when a user has ATHLETE role in a department
model AthleteProfile {
  id                String          @id @default(cuid())
  membershipId      String          @unique  // Links to DepartmentMembership
  
  // Personal
  dateOfBirth       DateTime?
  gender            Gender?
  
  // Federation
  federationId      String?         // e.g., DTB number (sport-specific)
  
  // Emergency
  emergencyContact  String?
  emergencyPhone    String?
  
  // Medical
  medicalNotes      String?         @db.Text
  allergies         String[]
  
  // Parent linking (for minors)
  parentUserId      String?
  parentEmail       String?         // For inviting parent
  parentRelation    String?         // Relation ID: "mother", "father", "guardian", "other"
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  membership        DepartmentMembership  @relation(fields: [membershipId], references: [id], onDelete: Cascade)
  
  groupMemberships  GroupMembership[]
  attendanceRecords AttendanceRecord[]
  competitionResults CompetitionResult[]
  aiInsights        AIInsight[]
  
  @@index([federationId])
  @@index([parentUserId])
}

/// Trainer-specific profile data
/// Created when a user has TRAINER role in a department
model TrainerProfile {
  id                String          @id @default(cuid())
  membershipId      String          @unique  // Links to DepartmentMembership
  
  // Qualifications
  qualifications    String[]        // ["C-Lizenz", "B-Lizenz"]
  specializations   String[]        // Apparatus/skill IDs: ["floor", "vault"]
  
  // Federation
  trainerId         String?         // Federation trainer ID
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  membership        DepartmentMembership  @relation(fields: [membershipId], references: [id], onDelete: Cascade)
  
  assignedGroups    TrainingGroup[] @relation("GroupTrainers")
  trainerHours      TrainerHours[]
  sessionNotes      SessionNote[]
  
  @@index([trainerId])
}

// ============================================================================
// TRAINING GROUPS
// ============================================================================

/// Training group (e.g., "Wettkampfgruppe 1", "Anfänger")
model TrainingGroup {
  id                String          @id @default(cuid())
  departmentId      String          // Links to SportDepartment
  name              String
  description       String?
  color             String?         // For calendar display
  
  // Category (sport-specific, loaded from config)
  categoryId        String?         // e.g., "e-jugend", "d-jugend"
  
  // Capacity
  maxAthletes       Int?
  
  // Settings
  isActive          Boolean         @default(true)
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  department        SportDepartment @relation(fields: [departmentId], references: [id], onDelete: Cascade)
  
  trainers          TrainerProfile[] @relation("GroupTrainers")
  athletes          GroupMembership[]
  recurringTrainings RecurringTraining[]
  sessions          TrainingSession[]
  
  @@unique([departmentId, name])
  @@index([departmentId])
  @@index([categoryId])
}

/// Links athletes to groups
model GroupMembership {
  id                String          @id @default(cuid())
  groupId           String
  athleteProfileId  String
  
  // Membership period
  joinedAt          DateTime        @default(now())
  leftAt            DateTime?
  
  // Status
  isActive          Boolean         @default(true)
  isPrimary         Boolean         @default(false)  // Primary group for athlete
  
  // Relations
  group             TrainingGroup   @relation(fields: [groupId], references: [id], onDelete: Cascade)
  athleteProfile    AthleteProfile  @relation(fields: [athleteProfileId], references: [id], onDelete: Cascade)
  
  @@unique([groupId, athleteProfileId])
  @@index([athleteProfileId])
}

// ============================================================================
// TRAINING SESSIONS
// ============================================================================

/// Recurring training schedule
model RecurringTraining {
  id                String          @id @default(cuid())
  groupId           String
  
  // Schedule
  dayOfWeek         Int             // 0 = Sunday, 1 = Monday, etc.
  startTime         String          // "18:00" (HH:mm format)
  endTime           String          // "20:00"
  
  // Location
  location          String?
  
  // Validity
  validFrom         DateTime        @default(now())
  validUntil        DateTime?
  
  // Status
  isActive          Boolean         @default(true)
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  group             TrainingGroup   @relation(fields: [groupId], references: [id], onDelete: Cascade)
  
  generatedSessions TrainingSession[]
  
  @@index([groupId])
  @@index([dayOfWeek])
}

/// Individual training session
model TrainingSession {
  id                String          @id @default(cuid())
  departmentId      String          // Links to SportDepartment
  groupId           String
  recurringId       String?         // If generated from recurring
  
  // Schedule
  date              DateTime        @db.Date
  startTime         String          // "18:00"
  endTime           String          // "20:00"
  
  // Location
  location          String?
  
  // Status
  status            SessionStatus   @default(SCHEDULED)
  
  // Cancellation
  cancelledAt       DateTime?
  cancellationReason String?
  
  // Focus/Theme (for AI context)
  focusAreas        String[]        // ["Boden", "Kraft"]
  plannedContent    String?         @db.Text
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  department        SportDepartment @relation(fields: [departmentId], references: [id], onDelete: Cascade)
  group             TrainingGroup   @relation(fields: [groupId], references: [id], onDelete: Cascade)
  recurring         RecurringTraining? @relation(fields: [recurringId], references: [id])
  
  attendanceRecords AttendanceRecord[]
  sessionNotes      SessionNote[]
  trainingSuggestion TrainingSuggestion?
  
  @@index([departmentId])
  @@index([groupId])
  @@index([date])
  @@index([status])
}

/// Attendance record for a session
model AttendanceRecord {
  id                String          @id @default(cuid())
  sessionId         String
  athleteProfileId  String
  
  // Status
  status            AttendanceStatus @default(ABSENT)
  
  // Timing
  arrivedAt         DateTime?
  leftAt            DateTime?
  
  // Notes
  excuseReason      String?
  notes             String?
  
  // Marked by
  markedByUserId    String?
  markedAt          DateTime        @default(now())
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  session           TrainingSession @relation(fields: [sessionId], references: [id], onDelete: Cascade)
  athleteProfile    AthleteProfile  @relation(fields: [athleteProfileId], references: [id], onDelete: Cascade)
  
  @@unique([sessionId, athleteProfileId])
  @@index([athleteProfileId])
  @@index([status])
}

/// Trainer notes for a session
model SessionNote {
  id                String          @id @default(cuid())
  sessionId         String
  trainerProfileId  String
  
  // Content
  content           String          @db.Text
  
  // Visibility
  isPrivate         Boolean         @default(false)  // Only visible to trainers
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  session           TrainingSession @relation(fields: [sessionId], references: [id], onDelete: Cascade)
  trainerProfile    TrainerProfile  @relation(fields: [trainerProfileId], references: [id])
  
  // AI processing
  aiInsights        AIInsight[]
  
  @@index([sessionId])
  @@index([trainerProfileId])
}

// ============================================================================
// AI FEATURES
// ============================================================================

/// AI-extracted insight from session notes
model AIInsight {
  id                String          @id @default(cuid())
  sessionNoteId     String
  athleteProfileId  String?         // Null if group-level insight
  
  // Content
  category          String          // "skill_progress", "struggle", "achievement", "behavior"
  content           String          @db.Text
  skillId           String?         // Reference to sport skill
  
  // Confidence
  confidence        Float           @default(0.8)
  
  // Timestamps
  createdAt         DateTime        @default(now())
  
  // Relations
  sessionNote       SessionNote     @relation(fields: [sessionNoteId], references: [id], onDelete: Cascade)
  athleteProfile    AthleteProfile? @relation(fields: [athleteProfileId], references: [id])
  
  @@index([sessionNoteId])
  @@index([athleteProfileId])
  @@index([category])
  @@index([skillId])
}

/// AI-generated training suggestion
model TrainingSuggestion {
  id                String          @id @default(cuid())
  sessionId         String          @unique  // One suggestion per session
  
  // Content (structured JSON)
  suggestion        Json            // TrainingSuggestionContent type
  
  // Generation metadata
  modelVersion      String          // e.g., "claude-3-5-sonnet-20241022"
  promptVersion     String          // Version of prompt template used
  generatedAt       DateTime        @default(now())
  
  // Trainer feedback
  wasUsed           Boolean?
  rating            Int?            // 1-5
  feedback          String?         @db.Text
  
  // Relations
  session           TrainingSession @relation(fields: [sessionId], references: [id], onDelete: Cascade)
  
  @@index([generatedAt])
}

// ============================================================================
// TRAINER HOURS
// ============================================================================

/// Trainer time tracking
model TrainerHours {
  id                String          @id @default(cuid())
  trainerProfileId  String
  
  // Time
  date              DateTime        @db.Date
  startTime         String          // "18:00"
  endTime           String          // "20:00"
  breakMinutes      Int             @default(0)
  
  // Type
  activityType      String          // "training", "competition", "meeting", "other"
  description       String?
  
  // Approval
  approvedAt        DateTime?
  approvedByUserId  String?
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  trainerProfile    TrainerProfile  @relation(fields: [trainerProfileId], references: [id], onDelete: Cascade)
  
  @@index([trainerProfileId])
  @@index([date])
}

// ============================================================================
// COMPETITIONS
// ============================================================================

/// Competition event
model Competition {
  id                String          @id @default(cuid())
  departmentId      String          // Links to SportDepartment
  
  // Details
  name              String
  type              CompetitionType
  description       String?
  
  // Schedule
  date              DateTime        @db.Date
  startTime         String?
  endTime           String?
  
  // Location
  location          String
  address           String?
  
  // Registration
  registrationDeadline DateTime?
  maxParticipants   Int?
  
  // External
  externalUrl       String?
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  department        SportDepartment @relation(fields: [departmentId], references: [id], onDelete: Cascade)
  
  results           CompetitionResult[]
  
  @@index([departmentId])
  @@index([date])
  @@index([type])
}

/// Competition result for an athlete
model CompetitionResult {
  id                String          @id @default(cuid())
  competitionId     String
  athleteProfileId  String
  
  // Category
  categoryId        String?         // Age/skill category ID
  apparatus         String?         // Apparatus ID: "floor", "beam", "vault", etc.
  
  // Results
  score             Float?
  placement         Int?
  
  // Notes
  notes             String?         @db.Text
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  competition       Competition     @relation(fields: [competitionId], references: [id], onDelete: Cascade)
  athleteProfile    AthleteProfile  @relation(fields: [athleteProfileId], references: [id], onDelete: Cascade)
  
  @@unique([competitionId, athleteProfileId, apparatus])
  @@index([athleteProfileId])
}

// ============================================================================
// DOCUMENTS
// ============================================================================

/// Document/file storage
model Document {
  id                String          @id @default(cuid())
  clubId            String
  departmentId      String?         // Optional: null = club-wide, set = department-specific
  
  // File info
  filename          String
  originalFilename  String
  mimeType          String
  sizeBytes         Int
  storageKey        String          // S3/Object storage key
  
  // Metadata
  title             String?
  description       String?
  category          DocumentCategory @default(GENERAL)
  
  // Access control
  isPublic          Boolean         @default(false)  // All club/department members can view
  allowedRoles      DepartmentRole[] @default([])    // Specific department roles
  
  // Uploader
  uploadedByUserId  String
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  deletedAt         DateTime?
  
  // Relations
  club              Club            @relation(fields: [clubId], references: [id], onDelete: Cascade)
  
  @@index([clubId])
  @@index([departmentId])
  @@index([category])
  @@index([deletedAt])
}

// ============================================================================
// ANNOUNCEMENTS
// ============================================================================

/// Club announcement
model Announcement {
  id                String          @id @default(cuid())
  clubId            String
  departmentId      String?         // Optional: null = club-wide, set = department-specific
  
  // Content
  title             String
  content           String          @db.Text
  priority          AnnouncementPriority @default(NORMAL)
  
  // Targeting
  targetDepartmentRoles DepartmentRole[] @default([])  // Empty = all members
  targetGroupIds    String[]        @default([])  // Specific groups
  
  // Scheduling
  publishAt         DateTime        @default(now())
  expiresAt         DateTime?
  
  // Status
  isDraft           Boolean         @default(false)
  
  // Author
  authorUserId      String
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  club              Club            @relation(fields: [clubId], references: [id], onDelete: Cascade)
  
  @@index([clubId])
  @@index([departmentId])
  @@index([publishAt])
  @@index([priority])
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================

/// User notification
/// NOTE: title and body are stored in the user's preferred locale (User.locale)
/// when the notification is created. The NotificationType is used to determine
/// the translation key for displaying in the UI if re-rendering is needed.
model Notification {
  id                String          @id @default(cuid())
  userId            String
  
  // Content
  type              NotificationType
  title             String
  body              String
  
  // Link
  actionUrl         String?
  
  // Status
  readAt            DateTime?
  
  // Timestamps
  createdAt         DateTime        @default(now())
  
  // Relations
  user              User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
  @@index([readAt])
  @@index([createdAt])
}

// ============================================================================
// WAITLIST & TRIALS
// ============================================================================

/// Waitlist entry for prospective members
model WaitlistEntry {
  id                String          @id @default(cuid())
  departmentId      String          // Links to SportDepartment
  
  // Contact
  firstName         String
  lastName          String
  email             String
  phone             String?
  
  // Child info (for athlete waitlist)
  childFirstName    String?
  childLastName     String?
  childDateOfBirth  DateTime?
  
  // Interest
  interestedGroupId String?
  notes             String?         @db.Text
  
  // Source
  source            String?         // "website", "referral", etc.
  
  // Status
  status            String          @default("waiting")  // "waiting", "contacted", "trial", "joined", "declined"
  
  // Trial
  trialSessionId    String?
  trialDate         DateTime?
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations
  department        SportDepartment @relation(fields: [departmentId], references: [id], onDelete: Cascade)
  
  @@index([departmentId])
  @@index([status])
  @@index([createdAt])
}

// ============================================================================
// SUBSCRIPTION & BILLING
// ============================================================================

/// Subscription plan type
enum SubscriptionPlan {
  FREE              // Free tier (limited features)
  DEPARTMENT_PRO    // Department Pro (€29/month)
  CLUB_PRO          // Club Pro (€79/month, unlimited departments)
}

/// Subscription - can belong to either a department (standalone) or club (consolidated)
model Subscription {
  id                String          @id @default(cuid())
  
  // Either clubId OR departmentId is set, not both
  clubId            String?         @unique  // For Club Pro subscriptions
  departmentId      String?         @unique  // For standalone department subscriptions
  
  // Plan
  plan              SubscriptionPlan @default(FREE)
  
  // Stripe
  stripeCustomerId  String?         @unique
  stripeSubscriptionId String?      @unique
  stripePriceId     String?
  
  // Status
  status            SubscriptionStatus @default(TRIALING)
  
  // Billing
  currentPeriodStart DateTime?
  currentPeriodEnd  DateTime?
  cancelAtPeriodEnd Boolean         @default(false)
  
  // Trial
  trialEndsAt       DateTime?
  
  // Usage limits (for Free tier)
  maxAthletes       Int             @default(50)
  maxTrainers       Int             @default(3)
  maxGroups         Int             @default(5)
  aiSuggestionsUsed Int             @default(0)
  aiSuggestionsLimit Int            @default(10)  // Monthly limit
  
  // Timestamps
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt
  
  // Relations - one of these will be set
  club              Club?           @relation(fields: [clubId], references: [id], onDelete: Cascade)
  department        SportDepartment? @relation("DepartmentSubscription", fields: [departmentId], references: [id], onDelete: Cascade)
  
  @@index([stripeCustomerId])
  @@index([status])
  @@index([plan])
}
```

---

## 4. Model Relationships Summary

| Parent              | Child                | Relationship | Cascade  |
| ------------------- | -------------------- | ------------ | -------- |
| User                | ClubMembership       | 1:N          | Delete   |
| User                | DepartmentMembership | 1:N          | Delete   |
| Club                | ClubMembership       | 1:N          | Delete   |
| Club                | SportDepartment      | 1:N          | SetNull  |
| SportDepartment     | DepartmentMembership | 1:N          | Delete   |
| DepartmentMembership| AthleteProfile       | 1:1          | Delete   |
| DepartmentMembership| TrainerProfile       | 1:1          | Delete   |
| SportDepartment     | TrainingGroup        | 1:N          | Delete   |
| TrainingGroup       | GroupMembership      | 1:N          | Delete   |
| TrainingGroup       | RecurringTraining    | 1:N          | Delete   |
| TrainingGroup       | TrainingSession      | 1:N          | Delete   |
| TrainingSession     | AttendanceRecord     | 1:N          | Delete   |
| TrainingSession     | SessionNote          | 1:N          | Delete   |
| SessionNote         | AIInsight            | 1:N          | Delete   |
| TrainingSession     | TrainingSuggestion   | 1:1          | Delete   |
| SportDepartment     | Competition          | 1:N          | Delete   |
| Competition         | CompetitionResult    | 1:N          | Delete   |
| Club                | Announcement         | 1:N          | Delete   |
| SportDepartment     | Announcement         | 1:N          | Delete   |
| User                | Notification         | 1:N          | Delete   |
| Club                | Document             | 1:N          | Delete   |
| SportDepartment     | Document             | 1:N          | Delete   |
| SportDepartment     | WaitlistEntry        | 1:N          | Delete   |
| Club                | Subscription         | 1:1          | Delete   |
| SportDepartment     | Subscription         | 1:1          | Delete   |

---

## 5. Indexes Strategy

### 5.1 Tenant Isolation
All department-scoped tables have `@@index([departmentId])` for efficient tenant queries.
Consolidated clubs additionally benefit from `@@index([clubId])` on SportDepartment.

### 5.2 Common Query Patterns

| Query Pattern         | Index                                       |
| --------------------- | ------------------------------------------- |
| User by email         | `@@index([email])` on User                  |
| Sessions by date      | `@@index([date])` on TrainingSession        |
| Attendance by session | Primary key on AttendanceRecord             |
| Insights by athlete   | `@@index([athleteProfileId])` on AIInsight  |
| Notifications by user | `@@index([userId, readAt])` on Notification |

### 5.3 Soft Delete Support
Tables with soft delete have `@@index([deletedAt])` for filtering.

---

## 6. Type Definitions

TypeScript types derived from Prisma schema:

```typescript
// types/database.ts

import { Prisma } from '@prisma/client';

// Full types with relations
export type UserWithMemberships = Prisma.UserGetPayload<{
  include: { memberships: { include: { club: true } } };
}>;

export type ClubWithMembers = Prisma.ClubGetPayload<{
  include: { 
    memberships: { 
      include: { 
        user: true;
        athleteProfile: true;
        trainerProfile: true;
      } 
    } 
  };
}>;

export type TrainingSessionWithDetails = Prisma.TrainingSessionGetPayload<{
  include: {
    group: true;
    attendanceRecords: { include: { athleteProfile: true } };
    sessionNotes: { include: { trainerProfile: true } };
    trainingSuggestion: true;
  };
}>;

// AI-related types (from JSON fields)
export interface TrainingSuggestionContent {
  sessionPlan: {
    warmup: SessionBlock;
    mainBlock: SessionBlock;
    conditioning: SessionBlock;
    cooldown: SessionBlock;
  };
  individualFocus: IndividualFocus[];
  reasoning: string;
  confidence: 'high' | 'medium' | 'low';
  alternativeApproaches: string[];
}

export interface SessionBlock {
  duration: number;  // minutes
  focus: string;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  description: string;
  duration: number;
  reps?: number;
  sets?: number;
  equipment?: string[];
  spotterRequired?: boolean;
}

export interface IndividualFocus {
  athleteId: string;
  athleteName: string;
  focusAreas: string[];
  modifications: string[];
  encouragement: string;
}
```

---

## 7. Migration Notes

### 7.1 Initial Migration
```bash
npx prisma migrate dev --name init
```

### 7.2 Seeding
```bash
npx prisma db seed
```

Seed file should create:
1. Demo club with sample data
2. Test users for each role
3. Sample training groups and sessions

### 7.3 Adding New Sports

When adding a new sport:
1. Create sport config in `sport-configs/`
2. No schema changes required (sport-specific data in `sportId` and `config` JSON fields)
3. Add sport to sport registry

---

## 8. Related Documents

| Document                   | Purpose                                    |
| -------------------------- | ------------------------------------------ |
| [plan.md](./plan.md)       | Product vision and architecture            |
| [api.md](./api.md)         | API endpoints using this schema            |
| [ai-spec.md](./ai-spec.md) | AI features and TrainingSuggestion details |