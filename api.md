# ClubCore - API Documentation

**Version:** 2.1.1  
**Last Updated:** November 28, 2025  
**Base URL:** `https://{department-slug}.clubcore.ai/api`

---

## 1. API Overview

ClubCore is a sport department management platform. The API is designed around departments as the primary tenant entity.

### 1.1 URL Structure

Most endpoints are scoped to a department (the primary tenant entity):

| Scope             | URL Pattern                          | Example                          |
| ----------------- | ------------------------------------ | -------------------------------- |
| Department-level  | `/api/departments/:departmentId/...` | Athletes, groups, sessions       |
| Club-level        | `/api/clubs/:clubId/...`             | Cross-department, billing (Club Pro) |

**Note:** Users must have appropriate roles at the department or club level to access endpoints.

### 1.2 Tenant Model

```
STANDALONE DEPARTMENT (Most Common)
───────────────────────────────────
URL: svesting-turnen.clubcore.ai
API: /api/departments/:departmentId/...

CONSOLIDATED CLUB (Club Pro)
────────────────────────────
URL: svesting.clubcore.ai
API: /api/clubs/:clubId/... (cross-department)
     /api/departments/:departmentId/... (department-specific)
```

### 1.2 Authentication

All API routes (except public endpoints) require authentication via NextAuth.js session cookie or Bearer token.

```http
Authorization: Bearer <jwt-token>
```

### 1.2 Response Format

All responses follow a consistent structure:

**Success Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable error message",
    "details": { ... }
  }
}
```

### 1.3 Common Error Codes

| Code               | HTTP Status | Description              |
| ------------------ | ----------- | ------------------------ |
| `UNAUTHORIZED`     | 401         | Not authenticated        |
| `FORBIDDEN`        | 403         | Insufficient permissions |
| `NOT_FOUND`        | 404         | Resource not found       |
| `VALIDATION_ERROR` | 400         | Invalid input data       |
| `CONFLICT`         | 409         | Resource already exists  |
| `RATE_LIMITED`     | 429         | Too many requests        |
| `INTERNAL_ERROR`   | 500         | Server error             |

### 1.4 Pagination

List endpoints support pagination:

```http
GET /api/athletes?page=1&limit=20
```

Response includes pagination metadata:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

### 1.5 Rate Limiting

| Endpoint Type  | Limit               |
| -------------- | ------------------- |
| Auth endpoints | 5 requests/minute   |
| AI endpoints   | 10 requests/minute  |
| General API    | 100 requests/minute |

### 1.6 Internationalization (i18n)

The API supports multiple languages for error messages and dynamic content.

**Request Header:**
```http
Accept-Language: de
```

Supported values: `de` (German, default), `en` (English)

**Behavior:**
- Error messages are returned in the requested language
- If no `Accept-Language` header is provided, the authenticated user's `locale` preference is used
- If no user is authenticated, defaults to `de`

**User Locale:**
- Stored in `User.locale` field
- Updated via `PATCH /api/users/me` (see User Endpoints)
- Used for email notifications and in-app content

---

## 2. Authentication Endpoints

### 2.1 Register

```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "trainer@svesting.de",
  "password": "SecurePassword123!",
  "firstName": "Tanja",
  "lastName": "Müller"
}
```

**Validation:**
- `email`: Valid email format, unique
- `password`: Min 8 chars, 1 uppercase, 1 number
- `firstName`: 1-50 chars
- `lastName`: 1-50 chars

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "clp1234...",
      "email": "trainer@svesting.de",
      "firstName": "Tanja",
      "lastName": "Müller"
    },
    "message": "Verification email sent"
  }
}
```

### 2.2 Login

```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "trainer@svesting.de",
  "password": "SecurePassword123!",
  "rememberMe": true
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "clp1234...",
      "email": "trainer@svesting.de",
      "firstName": "Tanja",
      "lastName": "Müller"
    },
    "memberships": [
      {
        "clubId": "clp5678...",
        "clubName": "SV Esting",
        "clubSlug": "svesting",
        "roles": ["TRAINER"]
      }
    ]
  }
}
```

### 2.3 Logout

```http
POST /api/auth/logout
```

**Response (200):**
```json
{
  "success": true,
  "data": { "message": "Logged out successfully" }
}
```

### 2.4 Forgot Password

```http
POST /api/auth/forgot-password
```

**Request Body:**
```json
{
  "email": "trainer@svesting.de"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { "message": "Password reset email sent if account exists" }
}
```

### 2.5 Reset Password

```http
POST /api/auth/reset-password
```

**Request Body:**
```json
{
  "token": "reset-token-from-email",
  "password": "NewSecurePassword123!"
}
```

### 2.6 Verify Email

```http
POST /api/auth/verify-email
```

**Request Body:**
```json
{
  "token": "verification-token-from-email"
}
```

### 2.7 Magic Link

```http
POST /api/auth/magic-link
```

**Request Body:**
```json
{
  "email": "trainer@svesting.de"
}
```

---

## 3. User Endpoints

### 3.1 Get Current User

```http
GET /api/users/me
```

**Required Role:** Authenticated

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clx...",
    "email": "trainer@svesting.de",
    "firstName": "Tanja",
    "lastName": "Müller",
    "avatarUrl": null,
    "phone": "+49 170 1234567",
    "locale": "de",
    "timezone": "Europe/Berlin",
    "emailNotifications": true,
    "pushNotifications": true,
    "memberships": [...]
  }
}
```

### 3.2 Update Current User

```http
PATCH /api/users/me
```

**Required Role:** Authenticated

**Request Body:**
```json
{
  "firstName": "Tanja",
  "lastName": "Müller",
  "phone": "+49 170 1234567",
  "locale": "en",
  "timezone": "Europe/Berlin",
  "emailNotifications": true,
  "pushNotifications": false
}
```

| Field                | Type    | Description                     |
| -------------------- | ------- | ------------------------------- |
| `firstName`          | string  | Optional                        |
| `lastName`           | string  | Optional                        |
| `phone`              | string  | Optional                        |
| `locale`             | string  | Language preference: `de`, `en` |
| `timezone`           | string  | IANA timezone                   |
| `emailNotifications` | boolean | Receive email notifications     |
| `pushNotifications`  | boolean | Receive push notifications      |

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clx...",
    "locale": "en",
    ...
  }
}
```

### 3.3 Change Password

```http
POST /api/users/me/change-password
```

**Required Role:** Authenticated

**Request Body:**
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword456!"
}
```

### 3.4 Delete Account

```http
DELETE /api/users/me
```

**Required Role:** Authenticated

Soft-deletes the user account. User must confirm via email link.

---

## 4. Department Endpoints

Departments are the primary tenant entity in ClubCore. A department can operate independently (standalone) or be part of a consolidated club.

### 4.1 Create Department (Standalone)

```http
POST /api/departments
```

**Required Role:** Authenticated user (becomes ADMIN)

**Request Body:**
```json
{
  "name": "SV Esting - Turnabteilung",
  "slug": "svesting-turnen",
  "sportId": "gymnastics",
  "email": "turnen@svesting.de",
  "phone": "+49 8142 12345"
}
```

**Validation:**
- `slug`: 3-50 chars, lowercase alphanumeric + hyphens, globally unique
- `sportId`: Must be a valid sport configuration (e.g., "gymnastics")

**Response (201):**
```json
{
  "success": true,
  "data": {
    "department": {
      "id": "clp5678...",
      "slug": "svesting-turnen",
      "name": "SV Esting - Turnabteilung",
      "sportId": "gymnastics",
      "clubId": null
    },
    "membership": {
      "id": "clp9012...",
      "roles": ["ADMIN"]
    },
    "subscription": {
      "plan": "FREE",
      "status": "ACTIVE"
    }
  }
}
```

### 4.2 Get Department

```http
GET /api/departments/:departmentId
```

**Required Role:** Department member

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clp5678...",
    "slug": "svesting-turnen",
    "name": "SV Esting - Turnabteilung",
    "sportId": "gymnastics",
    "clubId": null,
    "subscription": {
      "plan": "DEPARTMENT_PRO",
      "status": "ACTIVE"
    },
    "stats": {
      "athleteCount": 45,
      "trainerCount": 3,
      "groupCount": 4
    }
  }
}
```

### 4.3 Update Department

```http
PATCH /api/departments/:departmentId
```

**Required Role:** ADMIN

**Request Body (partial):**
```json
{
  "name": "SV Esting - Wettkampfturnen",
  "email": "wettkampf@svesting.de",
  "settings": {
    "allowParentAccess": true
  }
}
```

### 4.4 Department Onboarding Flow

The department onboarding is a multi-step process:

```http
POST /api/departments/:departmentId/onboarding
```

**Step 1: Basic Info** (already done at creation)

**Step 2: First Trainer**
```json
{
  "step": "trainer",
  "data": {
    "firstName": "Tanja",
    "lastName": "Müller",
    "qualifications": ["C-Lizenz"]
  }
}
```

**Step 3: First Group**
```json
{
  "step": "group",
  "data": {
    "name": "Wettkampfgruppe 1",
    "categoryId": "d-jugend",
    "schedule": {
      "dayOfWeek": 2,
      "startTime": "18:00",
      "endTime": "20:00"
    }
  }
}
```

---

## 5. Club Endpoints (Club Pro Only)

Clubs are optional organizational containers for multiple departments. They are only relevant for customers with Club Pro subscriptions.

### 5.1 Create Club (Consolidate Departments)

```http
POST /api/clubs
```

**Required Role:** ADMIN of at least one department

**Request Body:**
```json
{
  "name": "SV Esting",
  "slug": "svesting",
  "departmentIds": ["clp-dept-1", "clp-dept-2"]
}
```

**Note:** This consolidates existing standalone departments under a club. All department ADMINs become club ADMINs. The user creating the club becomes OWNER.

**Response (201):**
```json
{
  "success": true,
  "data": {
    "club": {
      "id": "clp1234...",
      "slug": "svesting",
      "name": "SV Esting"
    },
    "departments": [
      { "id": "clp-dept-1", "name": "Turnabteilung", "clubId": "clp1234..." },
      { "id": "clp-dept-2", "name": "Volleyball", "clubId": "clp1234..." }
    ],
    "message": "Club created. Upgrade to Club Pro to unlock cross-department features."
  }
}
```

### 5.2 Get Club

```http
GET /api/clubs/:clubId
```

**Required Role:** Club member (OWNER, ADMIN, or member of any department)
  "success": true,
  "data": {
    "club": {
      "id": "clp5678...",
      "slug": "svesting",
      "name": "SV Esting Turnabteilung",
      "sportId": "gymnastics"
    },
    "membership": {
      "roles": ["OWNER"]
    }
  }
}
```

### 3.2 Get Club

```http
GET /api/clubs/:clubId
```

**Required Role:** Club member

### 3.3 Update Club

```http
PATCH /api/clubs/:clubId
```

**Required Role:** OWNER, ADMIN

**Request Body (partial):**
```json
{
  "name": "SV Esting - Wettkampfturnen",
  "logoUrl": "https://...",
  "settings": {
    "defaultSessionDuration": 120
  }
}
```

### 3.4 Get Club Members

```http
GET /api/clubs/:clubId/members
```

**Required Role:** TRAINER+

**Query Parameters:**
- `role`: Filter by role (TRAINER, ATHLETE, etc.)
- `status`: Filter by status (ACTIVE, PENDING, etc.)
- `search`: Search by name/email
- `page`, `limit`: Pagination

### 3.5 Invite Member

```http
POST /api/clubs/:clubId/members/invite
```

**Required Role:** ADMIN+

**Request Body:**
```json
{
  "email": "neuer.trainer@email.de",
  "roles": ["TRAINER"],
  "message": "Willkommen im Team!"
}
```

---

## 5. Sport Department Endpoints

### 5.1 List Departments

```http
GET /api/clubs/:clubId/departments
```

**Required Role:** Any club member

**Response (200):**
```json
{
  "success": true,
  "data": {
    "departments": [
      {
        "id": "clp-dept-1",
        "slug": "turnen",
        "name": "Turnabteilung",
        "sportId": "gymnastics",
        "isActive": true,
        "memberCount": 45,
        "groupCount": 6
      }
    ]
  }
}
```

### 5.2 Create Department

```http
POST /api/clubs/:clubId/departments
```

**Required Role:** ADMIN+

**Request Body:**
```json
{
  "slug": "volleyball",
  "name": "Volleyballabteilung",
  "sportId": "volleyball",
  "description": "Unsere Volleyball-Abteilung"
}
```

### 5.3 Get Department

```http
GET /api/clubs/:clubId/departments/:departmentId
```

**Required Role:** Any department member

### 5.4 Update Department

```http
PATCH /api/clubs/:clubId/departments/:departmentId
```

**Required Role:** ADMIN+

### 5.5 Delete Department

```http
DELETE /api/clubs/:clubId/departments/:departmentId
```

**Required Role:** OWNER

**Note:** Soft delete. Department must have no active members.

### 5.6 List Department Members

```http
GET /api/clubs/:clubId/departments/:departmentId/members
```

**Required Role:** TRAINER+ in department

**Query Parameters:**
- `role`: Filter by role (TRAINER, ATHLETE, PARENT)
- `status`: Filter by membership status

### 5.7 Add Department Member

```http
POST /api/clubs/:clubId/departments/:departmentId/members
```

**Required Role:** ADMIN+ or TRAINER in department

**Request Body:**
```json
{
  "userId": "clp-user-1",
  "roles": ["ATHLETE"]
}
```

**Note:** User must already be a club member or have an account.

### 5.8 Update Department Member Roles

```http
PATCH /api/clubs/:clubId/departments/:departmentId/members/:userId
```

**Required Role:** ADMIN+

**Request Body:**
```json
{
  "roles": ["TRAINER", "ATHLETE"]
}
```

### 5.9 Remove Department Member

```http
DELETE /api/clubs/:clubId/departments/:departmentId/members/:userId
```

**Required Role:** ADMIN+

---

## 6. Athlete Endpoints

### 6.1 List Athletes

```http
GET /api/departments/:departmentId/athletes
```

**Required Role:** TRAINER+ in department

**Query Parameters:**
- `groupId`: Filter by training group
- `search`: Search by name
- `page`, `limit`: Pagination

**Response (200):**
```json
{
  "success": true,
  "data": {
    "athletes": [
      {
        "id": "clp-athlete-1",
        "membershipId": "clp-mem-1",
        "user": {
          "firstName": "Lisa",
          "lastName": "Schmidt",
          "email": "lisa.schmidt@email.de"
        },
        "dateOfBirth": "2015-03-15",
        "federationId": "12345678",
        "groups": [
          { "id": "clp-group-1", "name": "Wettkampfgruppe 1" }
        ]
      }
    ],
    "pagination": { ... }
  }
}
```

### 4.2 Get Athlete

```http
GET /api/clubs/:clubId/athletes/:athleteId
```

**Required Role:** TRAINER+ or self/parent

**Response includes:**
- Profile data
- Group memberships
- Recent attendance
- Recent insights
- Competition results

### 4.3 Create Athlete

```http
POST /api/clubs/:clubId/athletes
```

**Required Role:** ADMIN+

**Request Body:**
```json
{
  "firstName": "Lisa",
  "lastName": "Schmidt",
  "email": "lisa.schmidt@email.de",
  "dateOfBirth": "2015-03-15",
  "gender": "FEMALE",
  "federationId": "12345678",
  "parentEmail": "mutter.schmidt@email.de",
  "parentRelation": "Mutter",
  "emergencyContact": "Maria Schmidt",
  "emergencyPhone": "+49 171 1234567",
  "groupIds": ["clp-group-1"]
}
```

### 4.4 Update Athlete

```http
PATCH /api/clubs/:clubId/athletes/:athleteId
```

**Required Role:** ADMIN+ or self/parent (limited fields)

### 4.5 Get Athlete History

```http
GET /api/clubs/:clubId/athletes/:athleteId/history
```

**Required Role:** TRAINER+

**Query Parameters:**
- `from`, `to`: Date range
- `type`: Filter by insight type

**Response includes:**
- Session attendance
- AI insights over time
- Skill progression
- Competition results

---

## 5. Training Group Endpoints

### 5.1 List Groups

```http
GET /api/clubs/:clubId/groups
```

**Required Role:** TRAINER+

### 5.2 Create Group

```http
POST /api/clubs/:clubId/groups
```

**Required Role:** ADMIN+

**Request Body:**
```json
{
  "name": "Wettkampfgruppe 1",
  "description": "Fortgeschrittene Turner:innen, 10-14 Jahre",
  "categoryId": "d-jugend",
  "color": "#3B82F6",
  "maxAthletes": 15,
  "trainerIds": ["clp-trainer-1", "clp-trainer-2"]
}
```

### 5.3 Update Group

```http
PATCH /api/clubs/:clubId/groups/:groupId
```

### 5.4 Add Athletes to Group

```http
POST /api/clubs/:clubId/groups/:groupId/athletes
```

**Request Body:**
```json
{
  "athleteIds": ["clp-athlete-1", "clp-athlete-2"],
  "isPrimary": false
}
```

### 5.5 Remove Athlete from Group

```http
DELETE /api/clubs/:clubId/groups/:groupId/athletes/:athleteId
```

---

## 6. Training Session Endpoints

### 6.1 List Sessions

```http
GET /api/clubs/:clubId/sessions
```

**Query Parameters:**
- `groupId`: Filter by group
- `from`, `to`: Date range
- `status`: Filter by status
- `page`, `limit`: Pagination

### 6.2 Create Session

```http
POST /api/clubs/:clubId/sessions
```

**Required Role:** TRAINER+

**Request Body:**
```json
{
  "groupId": "clp-group-1",
  "date": "2025-12-01",
  "startTime": "18:00",
  "endTime": "20:00",
  "location": "Turnhalle Esting",
  "focusAreas": ["Boden", "Kraft"],
  "plannedContent": "Schwerpunkt Handstand und Kraftzirkel"
}
```

### 6.3 Get Session

```http
GET /api/clubs/:clubId/sessions/:sessionId
```

**Response includes:**
- Session details
- Attendance records
- Session notes
- AI suggestion (if generated)

### 6.4 Update Session

```http
PATCH /api/clubs/:clubId/sessions/:sessionId
```

### 6.5 Cancel Session

```http
POST /api/clubs/:clubId/sessions/:sessionId/cancel
```

**Request Body:**
```json
{
  "reason": "Halle wegen Veranstaltung belegt",
  "notifyMembers": true
}
```

### 6.6 Mark Attendance (Batch)

```http
POST /api/clubs/:clubId/sessions/:sessionId/attendance
```

**Required Role:** TRAINER+

**Request Body:**
```json
{
  "records": [
    { "athleteId": "clp-athlete-1", "status": "PRESENT" },
    { "athleteId": "clp-athlete-2", "status": "EXCUSED", "reason": "Krank" },
    { "athleteId": "clp-athlete-3", "status": "ABSENT" }
  ]
}
```

### 6.7 Update Single Attendance

```http
PATCH /api/clubs/:clubId/sessions/:sessionId/attendance/:athleteId
```

**Request Body:**
```json
{
  "status": "LATE",
  "arrivedAt": "18:15",
  "notes": "Stau auf der Autobahn"
}
```

---

## 7. Session Notes Endpoints

### 7.1 Add Session Note

```http
POST /api/clubs/:clubId/sessions/:sessionId/notes
```

**Required Role:** TRAINER

**Request Body:**
```json
{
  "content": "Heute haben wir Handstand geübt. Lisa hat große Fortschritte gemacht - sie kann jetzt 5 Sekunden frei stehen! Max kämpft noch mit der Balance, braucht mehr Kernkraft-Training. Die Gruppe war heute sehr motiviert.",
  "isPrivate": false
}
```

### 7.2 Get Session Notes

```http
GET /api/clubs/:clubId/sessions/:sessionId/notes
```

### 7.3 Update Note

```http
PATCH /api/clubs/:clubId/sessions/:sessionId/notes/:noteId
```

### 7.4 Delete Note

```http
DELETE /api/clubs/:clubId/sessions/:sessionId/notes/:noteId
```

---

## 8. AI Endpoints

### 8.1 Generate Training Suggestion

```http
POST /api/clubs/:clubId/sessions/:sessionId/ai/suggest
```

**Required Role:** TRAINER+

**Request Body (optional - uses session context by default):**
```json
{
  "additionalContext": "Nächste Woche ist Wettkampf, bitte Übungen anpassen",
  "focusAreas": ["Wettkampfvorbereitung"]
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "suggestion": {
      "sessionPlan": {
        "warmup": {
          "duration": 15,
          "focus": "Allgemeine Erwärmung mit Fokus auf Beweglichkeit",
          "exercises": [
            {
              "name": "Laufspiele",
              "description": "Verschiedene Laufvarianten quer durch die Halle",
              "duration": 5
            },
            {
              "name": "Dynamisches Dehnen",
              "description": "Armkreisen, Beinschwünge, Rumpfrotation",
              "duration": 5
            },
            {
              "name": "Kraftaktivierung",
              "description": "Liegestütze, Planks, Kniebeugen",
              "duration": 5
            }
          ]
        },
        "mainBlock": {
          "duration": 75,
          "focus": "Handstand-Progression und Bodenturnen",
          "exercises": [...]
        },
        "conditioning": {
          "duration": 15,
          "focus": "Kernkraft und Schulterstabilität",
          "exercises": [...]
        },
        "cooldown": {
          "duration": 10,
          "focus": "Dehnen und Entspannung",
          "exercises": [...]
        }
      },
      "individualFocus": [
        {
          "athleteId": "clp-athlete-1",
          "athleteName": "Lisa",
          "focusAreas": ["Handstand-Ausdauer"],
          "modifications": ["Längere Haltezeiten üben"],
          "encouragement": "Super Fortschritt beim freien Handstand!"
        },
        {
          "athleteId": "clp-athlete-2",
          "athleteName": "Max",
          "focusAreas": ["Kernkraft", "Balance"],
          "modifications": ["Mehr Wandhandstände", "Extra Plank-Übungen"],
          "encouragement": "Die Balance wird besser, dranbleiben!"
        }
      ],
      "reasoning": "Basierend auf den letzten Trainingsnotizen fokussiere ich auf Handstand-Progression. Lisa ist bereit für längere Haltezeiten, während Max noch Unterstützung bei der Kernkraft braucht.",
      "confidence": "high",
      "alternativeApproaches": [
        "Stationentraining mit verschiedenen Handstand-Progressionen",
        "Partner-Übungen für gegenseitiges Helfen"
      ]
    },
    "generatedAt": "2025-12-01T10:30:00Z",
    "modelVersion": "claude-3-5-sonnet-20241022"
  }
}
```

### 8.2 Extract Insights from Note

```http
POST /api/clubs/:clubId/sessions/:sessionId/notes/:noteId/ai/extract
```

**Required Role:** TRAINER+

**Response (200):**
```json
{
  "success": true,
  "data": {
    "insights": [
      {
        "athleteId": "clp-athlete-1",
        "athleteName": "Lisa",
        "category": "achievement",
        "content": "Kann jetzt 5 Sekunden im freien Handstand stehen",
        "skillId": "handstand",
        "confidence": 0.95
      },
      {
        "athleteId": "clp-athlete-2",
        "athleteName": "Max",
        "category": "struggle",
        "content": "Kämpft mit Balance im Handstand",
        "skillId": "handstand",
        "relatedStruggle": "balance",
        "confidence": 0.90
      },
      {
        "athleteId": null,
        "category": "group_observation",
        "content": "Gruppe war sehr motiviert",
        "confidence": 0.85
      }
    ]
  }
}
```

### 8.3 Rate Suggestion

```http
POST /api/clubs/:clubId/sessions/:sessionId/ai/suggest/feedback
```

**Request Body:**
```json
{
  "wasUsed": true,
  "rating": 4,
  "feedback": "Gute Vorschläge, aber die Kraftübungen waren etwas zu intensiv für die Jüngeren"
}
```

### 8.4 Get Athlete Insights

```http
GET /api/clubs/:clubId/athletes/:athleteId/insights
```

**Query Parameters:**
- `from`, `to`: Date range
- `category`: Filter by category
- `skillId`: Filter by skill

---

## 9. Competition Endpoints

### 9.1 List Competitions

```http
GET /api/clubs/:clubId/competitions
```

**Query Parameters:**
- `from`, `to`: Date range
- `type`: Competition type
- `upcoming`: Boolean (future only)

### 9.2 Create Competition

```http
POST /api/clubs/:clubId/competitions
```

**Required Role:** TRAINER+

**Request Body:**
```json
{
  "name": "Bayerische Meisterschaft U12",
  "type": "CHAMPIONSHIP",
  "date": "2025-02-15",
  "startTime": "09:00",
  "location": "Olympiahalle München",
  "address": "Spiridon-Louis-Ring 21, 80809 München",
  "registrationDeadline": "2025-01-31",
  "maxParticipants": 10,
  "description": "Qualifikation für Deutsche Meisterschaft"
}
```

### 9.3 Add Competition Results

```http
POST /api/clubs/:clubId/competitions/:competitionId/results
```

**Request Body:**
```json
{
  "results": [
    {
      "athleteId": "clp-athlete-1",
      "categoryId": "e-jugend",
      "apparatus": "Boden",
      "score": 12.5,
      "placement": 3
    },
    {
      "athleteId": "clp-athlete-1",
      "apparatus": "Sprung",
      "score": 11.8,
      "placement": 5
    }
  ]
}
```

---

## 10. Document Endpoints

### 10.1 List Documents

```http
GET /api/clubs/:clubId/documents
```

**Query Parameters:**
- `category`: Filter by category
- `search`: Search by title

### 10.2 Upload Document

```http
POST /api/clubs/:clubId/documents
Content-Type: multipart/form-data
```

**Form Fields:**
- `file`: File upload (max 10MB)
- `title`: Document title
- `description`: Optional description
- `category`: Document category
- `isPublic`: Boolean

### 10.3 Download Document

```http
GET /api/clubs/:clubId/documents/:documentId/download
```

### 10.4 Delete Document

```http
DELETE /api/clubs/:clubId/documents/:documentId
```

---

## 11. Announcement Endpoints

### 11.1 List Announcements

```http
GET /api/clubs/:clubId/announcements
```

### 11.2 Create Announcement

```http
POST /api/clubs/:clubId/announcements
```

**Required Role:** ADMIN+

**Request Body:**
```json
{
  "title": "Training fällt aus am 24.12.",
  "content": "Wegen der Feiertage findet am 24.12. kein Training statt. Wir wünschen frohe Weihnachten!",
  "priority": "HIGH",
  "targetRoles": [],
  "targetGroupIds": [],
  "publishAt": "2025-12-20T08:00:00Z",
  "expiresAt": "2025-12-25T00:00:00Z"
}
```

---

## 12. Trainer Hours Endpoints

### 12.1 List Trainer Hours

```http
GET /api/clubs/:clubId/trainer-hours
```

**Required Role:** ADMIN+ or self

**Query Parameters:**
- `trainerId`: Filter by trainer
- `from`, `to`: Date range
- `approved`: Filter by approval status

### 12.2 Log Hours

```http
POST /api/clubs/:clubId/trainer-hours
```

**Required Role:** TRAINER

**Request Body:**
```json
{
  "date": "2025-12-01",
  "startTime": "18:00",
  "endTime": "20:30",
  "breakMinutes": 0,
  "activityType": "training",
  "description": "Wettkampfgruppe 1"
}
```

### 12.3 Approve Hours

```http
POST /api/clubs/:clubId/trainer-hours/:hoursId/approve
```

**Required Role:** ADMIN+

---

## 13. Waitlist Endpoints

### 13.1 List Waitlist

```http
GET /api/clubs/:clubId/waitlist
```

**Required Role:** ADMIN+

### 13.2 Add to Waitlist

```http
POST /api/clubs/:clubId/waitlist
```

**Public endpoint or ADMIN+**

**Request Body:**
```json
{
  "firstName": "Maria",
  "lastName": "Huber",
  "email": "maria.huber@email.de",
  "phone": "+49 171 9876543",
  "childFirstName": "Emma",
  "childLastName": "Huber",
  "childDateOfBirth": "2017-05-20",
  "interestedGroupId": "clp-group-2",
  "notes": "Hat schon 2 Jahre Kinderturnen gemacht",
  "source": "website"
}
```

### 13.3 Update Waitlist Status

```http
PATCH /api/clubs/:clubId/waitlist/:entryId
```

**Request Body:**
```json
{
  "status": "trial",
  "trialDate": "2025-12-15",
  "trialSessionId": "clp-session-123"
}
```

---

## 14. Subscription Endpoints

### 14.1 Get Subscription Status

```http
GET /api/clubs/:clubId/subscription
```

**Required Role:** OWNER

### 14.2 Create Checkout Session

```http
POST /api/clubs/:clubId/subscription/checkout
```

**Required Role:** OWNER

**Response:**
```json
{
  "success": true,
  "data": {
    "checkoutUrl": "https://checkout.stripe.com/..."
  }
}
```

### 14.3 Create Portal Session

```http
POST /api/clubs/:clubId/subscription/portal
```

**Required Role:** OWNER

**Response:**
```json
{
  "success": true,
  "data": {
    "portalUrl": "https://billing.stripe.com/..."
  }
}
```

### 14.4 Stripe Webhook

```http
POST /api/webhooks/stripe
```

Handles:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_failed`

---

## 15. Notification Endpoints

### 15.1 List Notifications

```http
GET /api/notifications
```

**Query Parameters:**
- `unreadOnly`: Boolean
- `limit`: Max results

### 15.2 Mark as Read

```http
POST /api/notifications/:notificationId/read
```

### 15.3 Mark All as Read

```http
POST /api/notifications/read-all
```

---

## 16. Recurring Training Endpoints

### 16.1 List Recurring Trainings

```http
GET /api/clubs/:clubId/groups/:groupId/recurring
```

### 16.2 Create Recurring Training

```http
POST /api/clubs/:clubId/groups/:groupId/recurring
```

**Request Body:**
```json
{
  "dayOfWeek": 2,
  "startTime": "18:00",
  "endTime": "20:00",
  "location": "Turnhalle Esting",
  "validFrom": "2025-01-01",
  "validUntil": "2025-07-31"
}
```

### 16.3 Generate Sessions from Recurring

```http
POST /api/clubs/:clubId/groups/:groupId/recurring/:recurringId/generate
```

**Request Body:**
```json
{
  "from": "2025-01-01",
  "to": "2025-03-31",
  "skipDates": ["2025-02-10", "2025-02-17"]
}
```

---

## 17. Zod Validation Schemas

All API inputs are validated using Zod. Example schemas:

```typescript
// lib/validations/athlete.ts
import { z } from 'zod';

export const createAthleteSchema = z.object({
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  email: z.string().email().optional(),
  dateOfBirth: z.string().datetime().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY']).optional(),
  federationId: z.string().regex(/^[0-9]{8}$/).optional(),
  parentEmail: z.string().email().optional(),
  parentRelation: z.string().max(50).optional(),
  emergencyContact: z.string().max(100).optional(),
  emergencyPhone: z.string().max(20).optional(),
  groupIds: z.array(z.string().cuid()).optional(),
});

export const updateAthleteSchema = createAthleteSchema.partial();

// lib/validations/session.ts
export const createSessionSchema = z.object({
  groupId: z.string().cuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  location: z.string().max(200).optional(),
  focusAreas: z.array(z.string()).optional(),
  plannedContent: z.string().max(2000).optional(),
});

export const attendanceSchema = z.object({
  records: z.array(z.object({
    athleteId: z.string().cuid(),
    status: z.enum(['PRESENT', 'ABSENT', 'EXCUSED', 'LATE']),
    reason: z.string().max(200).optional(),
  })),
});
```

---

## 18. Related Documents

| Document                   | Purpose              |
| -------------------------- | -------------------- |
| [plan.md](./plan.md)       | Product overview     |
| [schema.md](./schema.md)   | Database schema      |
| [ai-spec.md](./ai-spec.md) | AI endpoint details  |
| [roadmap.md](./roadmap.md) | Implementation tasks |