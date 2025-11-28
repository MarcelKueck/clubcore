# ClubCore - Internationalization (i18n) Specification

**Version:** 2.1.1  
**Last Updated:** November 28, 2025  
**Framework:** next-intl  
**Default Language:** German (de)  
**Supported Languages:** German (de), English (en)

---

## 1. Overview

ClubCore is a sport department management platform that supports multiple languages. The i18n system handles UI translations, sport-specific terminology, email templates, date/time formatting, and dynamic content.

### 1.1 Design Goals

1. **Seamless Experience**: Users see content in their preferred language
2. **SEO-Friendly**: Proper URL structure for search engines
3. **Scalable**: Easy to add new languages
4. **Sport-Aware**: Sport terminology translates correctly per sport
5. **Fallback Chain**: Graceful degradation if translation missing

### 1.2 Supported Languages

| Code | Language | Status    | Coverage Target |
| ---- | -------- | --------- | --------------- |
| `de` | German   | Primary   | 100%            |
| `en` | English  | Secondary | 100%            |
| `fr` | French   | Future    | -               |
| `es` | Spanish  | Future    | -               |
| `it` | Italian  | Future    | -               |

---

## 2. Architecture

### 2.1 Technology Stack

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         i18n Architecture                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────┐     ┌────────────────┐     ┌────────────────┐           │
│  │   next-intl    │     │   Messages     │     │   Middleware   │           │
│  │   Framework    │────▶│   (JSON)       │◀────│   (Routing)    │           │
│  └────────────────┘     └────────────────┘     └────────────────┘           │
│          │                      │                      │                     │
│          ▼                      ▼                      ▼                     │
│  ┌────────────────┐     ┌────────────────┐     ┌────────────────┐           │
│  │  Translation   │     │ Sport-Specific │     │    Locale      │           │
│  │   Functions    │     │  Terminology   │     │   Detection    │           │
│  │  t(), format() │     │   per Config   │     │                │           │
│  └────────────────┘     └────────────────┘     └────────────────┘           │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 URL Structure

ClubCore uses **path-based routing** for i18n, combined with subdomain multi-tenancy:

```
STANDALONE DEPARTMENTS:
https://{dept-slug}.clubcore.ai/{locale}/...

Examples:
https://svesting-turnen.clubcore.ai/de/dashboard    (German)
https://svesting-turnen.clubcore.ai/en/dashboard    (English)
https://svesting-turnen.clubcore.ai/de/athletes     (German)

CONSOLIDATED CLUBS (Club Pro):
https://{club-slug}.clubcore.ai/{locale}/...

Examples:
https://svesting.clubcore.ai/de/dashboard           (German, club view)
https://svesting.clubcore.ai/en/turnen/athletes     (English, department view)
```

**Marketing site:**
```
https://clubcore.ai/de                          (German landing)
https://clubcore.ai/en                          (English landing)
```

### 2.3 Locale Detection Priority

1. URL path (`/de/...` or `/en/...`)
2. User preference (stored in `User.locale`)
3. Cookie (`NEXT_LOCALE`)
4. Browser `Accept-Language` header
5. Default: `de` (German)

---

## 3. Project Structure

### 3.1 Directory Layout

```
src/
├── i18n/
│   ├── config.ts                 # i18n configuration
│   ├── request.ts                # Server-side locale handling
│   └── navigation.ts             # Localized navigation helpers
├── messages/
│   ├── de/
│   │   ├── common.json           # Shared UI strings
│   │   ├── auth.json             # Authentication
│   │   ├── athletes.json         # Athlete management
│   │   ├── sessions.json         # Training sessions
│   │   ├── groups.json           # Training groups
│   │   ├── competitions.json     # Competitions
│   │   ├── ai.json               # AI features
│   │   ├── settings.json         # Settings
│   │   ├── errors.json           # Error messages
│   │   ├── emails.json           # Email templates
│   │   └── sports/
│   │       └── gymnastics.json   # Gymnastics terminology
│   ├── en/
│   │   ├── common.json
│   │   ├── auth.json
│   │   └── ... (same structure)
│   └── index.ts                  # Message loader
├── lib/
│   └── i18n/
│       └── use-sport-terminology.ts  # Sport terminology hook
├── app/
│   └── [locale]/                 # Locale segment
│       ├── layout.tsx
│       ├── page.tsx
│       ├── (auth)/
│       │   ├── login/
│       │   └── register/
│       └── (app)/
│           ├── dashboard/
│           ├── athletes/
│           └── ...
└── middleware.ts                 # Locale routing middleware
```

### 3.2 Configuration Files

```typescript
// src/i18n/config.ts

export const locales = ['de', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'de';

export const localeNames: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
};

export const localeFlags: Record<Locale, string> = {
  de: '🇩🇪',
  en: '🇬🇧',
};

// Date/time format configurations per locale
export const dateFormats: Record<Locale, Intl.DateTimeFormatOptions> = {
  de: { day: '2-digit', month: '2-digit', year: 'numeric' },  // 24.12.2025
  en: { month: 'short', day: 'numeric', year: 'numeric' },    // Dec 24, 2025
};

export const timeFormats: Record<Locale, Intl.DateTimeFormatOptions> = {
  de: { hour: '2-digit', minute: '2-digit', hour12: false },  // 18:30
  en: { hour: 'numeric', minute: '2-digit', hour12: true },   // 6:30 PM
};

// Number formats
export const numberFormats: Record<Locale, Intl.NumberFormatOptions> = {
  de: { style: 'decimal', minimumFractionDigits: 2 },  // 1.234,56
  en: { style: 'decimal', minimumFractionDigits: 2 },  // 1,234.56
};

// Currency
export const currencyFormats: Record<Locale, Intl.NumberFormatOptions> = {
  de: { style: 'currency', currency: 'EUR' },  // 29,00 €
  en: { style: 'currency', currency: 'EUR' },  // €29.00
};
```

```typescript
// src/i18n/request.ts

import { getRequestConfig } from 'next-intl/server';
import { locales, defaultLocale, type Locale } from './config';

export default getRequestConfig(async ({ locale }) => {
  // Validate locale
  const validLocale = locales.includes(locale as Locale) 
    ? (locale as Locale) 
    : defaultLocale;

  // Load messages for the locale
  const messages = {
    ...(await import(`@/messages/${validLocale}/common.json`)).default,
    ...(await import(`@/messages/${validLocale}/auth.json`)).default,
    ...(await import(`@/messages/${validLocale}/athletes.json`)).default,
    ...(await import(`@/messages/${validLocale}/sessions.json`)).default,
    ...(await import(`@/messages/${validLocale}/groups.json`)).default,
    ...(await import(`@/messages/${validLocale}/competitions.json`)).default,
    ...(await import(`@/messages/${validLocale}/ai.json`)).default,
    ...(await import(`@/messages/${validLocale}/settings.json`)).default,
    ...(await import(`@/messages/${validLocale}/errors.json`)).default,
    // Sport-specific translations (loaded dynamically per club)
    ...(await import(`@/messages/${validLocale}/sports/gymnastics.json`)).default,
  };

  return {
    locale: validLocale,
    messages,
    timeZone: 'Europe/Berlin',
    now: new Date(),
  };
});
```

```typescript
// src/i18n/navigation.ts

import { createSharedPathnamesNavigation } from 'next-intl/navigation';
import { locales } from './config';

export const { Link, redirect, usePathname, useRouter } = 
  createSharedPathnamesNavigation({ locales });
```

### 3.3 Middleware

```typescript
// src/middleware.ts

import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from '@/i18n/config';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',  // Always show locale in URL
  localeDetection: true,
});

export default function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl;
  
  // Extract club slug from subdomain
  const subdomain = hostname.split('.')[0];
  const isClubSubdomain = subdomain !== 'www' && subdomain !== 'clubcore';
  
  // Skip i18n for API routes
  if (pathname.startsWith('/api')) {
    return NextResponse.next();
  }
  
  // Apply i18n middleware
  const response = intlMiddleware(request);
  
  // Set club context header for downstream use
  if (isClubSubdomain) {
    response.headers.set('x-club-slug', subdomain);
  }
  
  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
```

---

## 4. Translation Files

### 4.1 Common Translations

```json
// messages/de/common.json
{
  "app": {
    "name": "ClubCore",
    "tagline": "KI-gestützte Vereinsverwaltung"
  },
  "navigation": {
    "dashboard": "Dashboard",
    "athletes": "Sportler",
    "groups": "Gruppen",
    "sessions": "Training",
    "competitions": "Wettkämpfe",
    "documents": "Dokumente",
    "announcements": "Ankündigungen",
    "settings": "Einstellungen"
  },
  "actions": {
    "save": "Speichern",
    "cancel": "Abbrechen",
    "delete": "Löschen",
    "edit": "Bearbeiten",
    "add": "Hinzufügen",
    "create": "Erstellen",
    "search": "Suchen",
    "filter": "Filtern",
    "export": "Exportieren",
    "import": "Importieren",
    "confirm": "Bestätigen",
    "back": "Zurück",
    "next": "Weiter",
    "submit": "Absenden",
    "close": "Schließen"
  },
  "status": {
    "loading": "Wird geladen...",
    "saving": "Wird gespeichert...",
    "success": "Erfolgreich",
    "error": "Fehler",
    "pending": "Ausstehend",
    "active": "Aktiv",
    "inactive": "Inaktiv"
  },
  "time": {
    "today": "Heute",
    "yesterday": "Gestern",
    "tomorrow": "Morgen",
    "thisWeek": "Diese Woche",
    "thisMonth": "Dieser Monat",
    "ago": "vor {time}",
    "in": "in {time}"
  },
  "pagination": {
    "previous": "Zurück",
    "next": "Weiter",
    "page": "Seite {current} von {total}",
    "showing": "Zeige {from}-{to} von {total}"
  },
  "confirmation": {
    "deleteTitle": "Löschen bestätigen",
    "deleteMessage": "Möchten Sie {item} wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    "unsavedChanges": "Sie haben ungespeicherte Änderungen. Möchten Sie die Seite wirklich verlassen?"
  }
}
```

```json
// messages/en/common.json
{
  "app": {
    "name": "ClubCore",
    "tagline": "AI-powered club management"
  },
  "navigation": {
    "dashboard": "Dashboard",
    "athletes": "Athletes",
    "groups": "Groups",
    "sessions": "Training",
    "competitions": "Competitions",
    "documents": "Documents",
    "announcements": "Announcements",
    "settings": "Settings"
  },
  "actions": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit",
    "add": "Add",
    "create": "Create",
    "search": "Search",
    "filter": "Filter",
    "export": "Export",
    "import": "Import",
    "confirm": "Confirm",
    "back": "Back",
    "next": "Next",
    "submit": "Submit",
    "close": "Close"
  },
  "status": {
    "loading": "Loading...",
    "saving": "Saving...",
    "success": "Success",
    "error": "Error",
    "pending": "Pending",
    "active": "Active",
    "inactive": "Inactive"
  },
  "time": {
    "today": "Today",
    "yesterday": "Yesterday",
    "tomorrow": "Tomorrow",
    "thisWeek": "This week",
    "thisMonth": "This month",
    "ago": "{time} ago",
    "in": "in {time}"
  },
  "pagination": {
    "previous": "Previous",
    "next": "Next",
    "page": "Page {current} of {total}",
    "showing": "Showing {from}-{to} of {total}"
  },
  "confirmation": {
    "deleteTitle": "Confirm deletion",
    "deleteMessage": "Are you sure you want to delete {item}? This action cannot be undone.",
    "unsavedChanges": "You have unsaved changes. Are you sure you want to leave?"
  }
}
```

### 4.2 Athletes Translations

```json
// messages/de/athletes.json
{
  "athletes": {
    "title": "Sportler",
    "subtitle": "Verwalte alle Sportler deines Vereins",
    "addAthlete": "Sportler hinzufügen",
    "editAthlete": "Sportler bearbeiten",
    "noAthletes": "Noch keine Sportler vorhanden",
    "noAthletesDescription": "Füge deinen ersten Sportler hinzu, um loszulegen.",
    
    "fields": {
      "firstName": "Vorname",
      "lastName": "Nachname",
      "email": "E-Mail",
      "dateOfBirth": "Geburtsdatum",
      "gender": "Geschlecht",
      "federationId": "Verbandsnummer",
      "groups": "Trainingsgruppen",
      "emergencyContact": "Notfallkontakt",
      "emergencyPhone": "Notfallnummer",
      "medicalNotes": "Medizinische Hinweise",
      "allergies": "Allergien"
    },
    
    "gender": {
      "male": "Männlich",
      "female": "Weiblich",
      "other": "Divers",
      "preferNotToSay": "Keine Angabe"
    },
    
    "parent": {
      "title": "Erziehungsberechtigte/r",
      "email": "E-Mail des Erziehungsberechtigten",
      "relation": "Beziehung",
      "relations": {
        "mother": "Mutter",
        "father": "Vater",
        "guardian": "Vormund",
        "other": "Andere"
      },
      "inviteSent": "Einladung gesendet",
      "sendInvite": "Einladung senden"
    },
    
    "tabs": {
      "overview": "Übersicht",
      "attendance": "Anwesenheit",
      "progress": "Fortschritt",
      "competitions": "Wettkämpfe"
    },
    
    "stats": {
      "attendanceRate": "Anwesenheitsrate",
      "sessionsAttended": "Besuchte Trainings",
      "competitionsEntered": "Wettkampfteilnahmen",
      "memberSince": "Mitglied seit"
    },
    
    "messages": {
      "created": "Sportler erfolgreich erstellt",
      "updated": "Sportler erfolgreich aktualisiert",
      "deleted": "Sportler erfolgreich gelöscht",
      "inviteSent": "Einladung wurde gesendet"
    }
  }
}
```

```json
// messages/en/athletes.json
{
  "athletes": {
    "title": "Athletes",
    "subtitle": "Manage all athletes in your club",
    "addAthlete": "Add athlete",
    "editAthlete": "Edit athlete",
    "noAthletes": "No athletes yet",
    "noAthletesDescription": "Add your first athlete to get started.",
    
    "fields": {
      "firstName": "First name",
      "lastName": "Last name",
      "email": "Email",
      "dateOfBirth": "Date of birth",
      "gender": "Gender",
      "federationId": "Federation ID",
      "groups": "Training groups",
      "emergencyContact": "Emergency contact",
      "emergencyPhone": "Emergency phone",
      "medicalNotes": "Medical notes",
      "allergies": "Allergies"
    },
    
    "gender": {
      "male": "Male",
      "female": "Female",
      "other": "Other",
      "preferNotToSay": "Prefer not to say"
    },
    
    "parent": {
      "title": "Parent/Guardian",
      "email": "Parent email",
      "relation": "Relationship",
      "relations": {
        "mother": "Mother",
        "father": "Father",
        "guardian": "Guardian",
        "other": "Other"
      },
      "inviteSent": "Invite sent",
      "sendInvite": "Send invite"
    },
    
    "tabs": {
      "overview": "Overview",
      "attendance": "Attendance",
      "progress": "Progress",
      "competitions": "Competitions"
    },
    
    "stats": {
      "attendanceRate": "Attendance rate",
      "sessionsAttended": "Sessions attended",
      "competitionsEntered": "Competitions entered",
      "memberSince": "Member since"
    },
    
    "messages": {
      "created": "Athlete created successfully",
      "updated": "Athlete updated successfully",
      "deleted": "Athlete deleted successfully",
      "inviteSent": "Invitation has been sent"
    }
  }
}
```

### 4.3 Sessions Translations

```json
// messages/de/sessions.json
{
  "sessions": {
    "title": "Training",
    "subtitle": "Trainings planen und verwalten",
    "addSession": "Training hinzufügen",
    "editSession": "Training bearbeiten",
    "noSessions": "Keine Trainings geplant",
    
    "fields": {
      "date": "Datum",
      "startTime": "Beginn",
      "endTime": "Ende",
      "group": "Gruppe",
      "location": "Ort",
      "focusAreas": "Schwerpunkte",
      "plannedContent": "Geplanter Inhalt",
      "notes": "Notizen"
    },
    
    "status": {
      "scheduled": "Geplant",
      "inProgress": "Läuft",
      "completed": "Abgeschlossen",
      "cancelled": "Abgesagt"
    },
    
    "attendance": {
      "title": "Anwesenheit",
      "markAttendance": "Anwesenheit erfassen",
      "present": "Anwesend",
      "absent": "Abwesend",
      "excused": "Entschuldigt",
      "late": "Verspätet",
      "allPresent": "Alle anwesend",
      "reason": "Grund"
    },
    
    "notes": {
      "title": "Trainingsnotizen",
      "addNote": "Notiz hinzufügen",
      "placeholder": "Wie war das Training? Notiere Beobachtungen zu einzelnen Sportlern...",
      "private": "Privat (nur für Trainer sichtbar)",
      "public": "Öffentlich"
    },
    
    "cancel": {
      "title": "Training absagen",
      "reason": "Grund der Absage",
      "notifyMembers": "Mitglieder benachrichtigen",
      "confirm": "Training absagen"
    },
    
    "calendar": {
      "month": "Monat",
      "week": "Woche",
      "day": "Tag",
      "list": "Liste"
    },
    
    "messages": {
      "created": "Training erfolgreich erstellt",
      "updated": "Training erfolgreich aktualisiert",
      "cancelled": "Training wurde abgesagt",
      "attendanceSaved": "Anwesenheit gespeichert"
    }
  }
}
```

### 4.4 AI Feature Translations

```json
// messages/de/ai.json
{
  "ai": {
    "title": "KI-Assistent",
    "subtitle": "Intelligente Trainingsvorschläge basierend auf deinen Notizen",
    
    "suggestions": {
      "title": "Trainingsvorschlag",
      "generate": "Vorschlag generieren",
      "generating": "Vorschlag wird erstellt...",
      "regenerate": "Neu generieren",
      "noSuggestion": "Noch kein Vorschlag vorhanden",
      "generatePrompt": "Generiere einen KI-Vorschlag basierend auf den letzten Trainingsnotizen",
      
      "sections": {
        "warmup": "Aufwärmen",
        "mainBlock": "Hauptteil",
        "conditioning": "Konditionierung",
        "cooldown": "Abwärmen"
      },
      
      "individualFocus": "Individuelle Schwerpunkte",
      "reasoning": "Begründung",
      "alternatives": "Alternative Ansätze",
      
      "confidence": {
        "high": "Hohe Konfidenz",
        "medium": "Mittlere Konfidenz",
        "low": "Niedrige Konfidenz"
      }
    },
    
    "insights": {
      "title": "Erkenntnisse",
      "extracted": "Extrahierte Erkenntnisse",
      "categories": {
        "achievement": "Erfolg",
        "struggle": "Schwierigkeit",
        "skillProgress": "Fortschritt",
        "behavior": "Verhalten",
        "injury": "Verletzung",
        "groupObservation": "Gruppenbeobachtung"
      }
    },
    
    "feedback": {
      "title": "Feedback",
      "wasUsed": "Wurde dieser Vorschlag verwendet?",
      "rating": "Bewertung",
      "comment": "Kommentar (optional)",
      "submit": "Feedback senden",
      "thankYou": "Danke für dein Feedback!"
    },
    
    "limits": {
      "title": "KI-Nutzung",
      "remaining": "{count} Vorschläge verbleibend",
      "resetTime": "Zurückgesetzt um Mitternacht",
      "upgrade": "Auf Pro upgraden für mehr Vorschläge"
    },
    
    "errors": {
      "generationFailed": "Vorschlag konnte nicht erstellt werden",
      "rateLimited": "Tageslimit erreicht. Bitte morgen erneut versuchen.",
      "noNotes": "Füge erst Trainingsnotizen hinzu"
    }
  }
}
```

```json
// messages/en/ai.json
{
  "ai": {
    "title": "AI Assistant",
    "subtitle": "Intelligent training suggestions based on your notes",
    
    "suggestions": {
      "title": "Training Suggestion",
      "generate": "Generate suggestion",
      "generating": "Generating suggestion...",
      "regenerate": "Regenerate",
      "noSuggestion": "No suggestion available yet",
      "generatePrompt": "Generate an AI suggestion based on recent training notes",
      
      "sections": {
        "warmup": "Warm-up",
        "mainBlock": "Main block",
        "conditioning": "Conditioning",
        "cooldown": "Cool-down"
      },
      
      "individualFocus": "Individual focus",
      "reasoning": "Reasoning",
      "alternatives": "Alternative approaches",
      
      "confidence": {
        "high": "High confidence",
        "medium": "Medium confidence",
        "low": "Low confidence"
      }
    },
    
    "insights": {
      "title": "Insights",
      "extracted": "Extracted insights",
      "categories": {
        "achievement": "Achievement",
        "struggle": "Struggle",
        "skillProgress": "Progress",
        "behavior": "Behavior",
        "injury": "Injury",
        "groupObservation": "Group observation"
      }
    },
    
    "feedback": {
      "title": "Feedback",
      "wasUsed": "Was this suggestion used?",
      "rating": "Rating",
      "comment": "Comment (optional)",
      "submit": "Submit feedback",
      "thankYou": "Thank you for your feedback!"
    },
    
    "limits": {
      "title": "AI Usage",
      "remaining": "{count} suggestions remaining",
      "resetTime": "Resets at midnight",
      "upgrade": "Upgrade to Pro for more suggestions"
    },
    
    "errors": {
      "generationFailed": "Could not generate suggestion",
      "rateLimited": "Daily limit reached. Please try again tomorrow.",
      "noNotes": "Add training notes first"
    }
  }
}
```

### 4.5 Error Translations

```json
// messages/de/errors.json
{
  "errors": {
    "general": {
      "somethingWentWrong": "Etwas ist schiefgelaufen",
      "tryAgain": "Bitte versuche es erneut",
      "pageNotFound": "Seite nicht gefunden",
      "pageNotFoundDescription": "Die gesuchte Seite existiert nicht.",
      "unauthorized": "Nicht autorisiert",
      "unauthorizedDescription": "Du hast keine Berechtigung für diese Aktion.",
      "forbidden": "Zugriff verweigert",
      "serverError": "Serverfehler",
      "networkError": "Netzwerkfehler",
      "timeout": "Zeitüberschreitung"
    },
    
    "validation": {
      "required": "{field} ist erforderlich",
      "invalidEmail": "Ungültige E-Mail-Adresse",
      "invalidPhone": "Ungültige Telefonnummer",
      "invalidDate": "Ungültiges Datum",
      "minLength": "{field} muss mindestens {min} Zeichen haben",
      "maxLength": "{field} darf maximal {max} Zeichen haben",
      "passwordTooWeak": "Passwort ist zu schwach",
      "passwordMismatch": "Passwörter stimmen nicht überein",
      "invalidFederationId": "Ungültige Verbandsnummer"
    },
    
    "auth": {
      "invalidCredentials": "Ungültige Anmeldedaten",
      "emailNotVerified": "E-Mail-Adresse nicht bestätigt",
      "accountLocked": "Konto gesperrt. Bitte versuche es später erneut.",
      "sessionExpired": "Sitzung abgelaufen. Bitte erneut anmelden.",
      "emailInUse": "Diese E-Mail-Adresse wird bereits verwendet"
    },
    
    "club": {
      "slugTaken": "Diese Club-URL ist bereits vergeben",
      "notFound": "Club nicht gefunden",
      "notMember": "Du bist kein Mitglied dieses Clubs"
    },
    
    "athlete": {
      "notFound": "Sportler nicht gefunden",
      "alreadyInGroup": "Sportler ist bereits in dieser Gruppe"
    },
    
    "session": {
      "notFound": "Training nicht gefunden",
      "alreadyCancelled": "Training ist bereits abgesagt",
      "inPast": "Kann keine vergangenen Trainings bearbeiten"
    }
  }
}
```

---

## 5. Sport-Specific Translations

Sport terminology requires its own translation files because it's specific to each sport, not just each language. The sport config files (e.g., `gymnastics.ts`) contain IDs that map to these translations.

### 5.1 Gymnastics Translations

```json
// messages/de/sports/gymnastics.json
{
  "sports": {
    "gymnastics": {
      "name": "Gerätturnen",
      "shortName": "Turnen",
      
      "terminology": {
        "athlete": { "singular": "Turner/in", "plural": "Turner/innen" },
        "trainer": { "singular": "Trainer/in", "plural": "Trainer/innen" },
        "group": { "singular": "Trainingsgruppe", "plural": "Trainingsgruppen" },
        "session": { "singular": "Training", "plural": "Trainings" }
      },
      
      "categories": {
        "minis": { "name": "Minis", "description": "Spielerisches Turnen für die Kleinsten" },
        "f-jugend": { "name": "F-Jugend", "description": "Grundlagentraining (6-8 Jahre)" },
        "e-jugend": { "name": "E-Jugend", "description": "Aufbautraining (8-10 Jahre)" },
        "d-jugend": { "name": "D-Jugend", "description": "Leistungsaufbau (10-12 Jahre)" },
        "c-jugend": { "name": "C-Jugend", "description": "Leistungstraining (12-14 Jahre)" },
        "b-jugend": { "name": "B-Jugend", "description": "Wettkampftraining (14-16 Jahre)" },
        "a-jugend": { "name": "A-Jugend", "description": "Hochleistungstraining (16-18 Jahre)" },
        "aktive": { "name": "Aktive", "description": "Erwachsene Wettkampfturner" },
        "masters": { "name": "Masters", "description": "Seniorenturnen (30+)" }
      },
      
      "apparatus": {
        "floor": "Boden",
        "vault": "Sprung",
        "beam": "Schwebebalken",
        "uneven-bars": "Stufenbarren",
        "high-bar": "Reck",
        "parallel-bars": "Barren",
        "rings": "Ringe",
        "pommel-horse": "Pauschenpferd"
      },
      
      "levels": {
        "p1": { "name": "P1", "description": "Einsteiger-Pflichtprogramm" },
        "p2": { "name": "P2", "description": "Anfänger-Pflichtprogramm" },
        "p3": { "name": "P3", "description": "Fortgeschrittene Anfänger" },
        "p4": { "name": "P4", "description": "Untere Mittelstufe" },
        "p5": { "name": "P5", "description": "Mittelstufe" },
        "p6": { "name": "P6", "description": "Obere Mittelstufe" },
        "p7": { "name": "P7", "description": "Fortgeschritten" },
        "p8": { "name": "P8", "description": "Leistungsturnen" },
        "lk1": { "name": "LK 1", "description": "Leistungsklasse 1" },
        "lk2": { "name": "LK 2", "description": "Leistungsklasse 2" },
        "lk3": { "name": "LK 3", "description": "Leistungsklasse 3 (Spitze)" },
        "bundesliga": { "name": "Bundesliga", "description": "Höchste Liga" },
        "masters": { "name": "Masters", "description": "Seniorenwettkämpfe" }
      },
      
      "competitionTypes": {
        "individual": { "name": "Einzelwettkampf", "description": "Einzelwertung an allen Geräten" },
        "team": { "name": "Mannschaftswettkampf", "description": "Mannschaftswertung mit Streichresultat" },
        "league": { "name": "Ligawettkampf", "description": "Wettkampf im Ligabetrieb" },
        "club-championship": { "name": "Vereinsmeisterschaft", "description": "Interne Vereinsmeisterschaft" },
        "district-championship": { "name": "Gaumeisterschaft", "description": "Meisterschaft auf Gauebene" },
        "state-championship": { "name": "Landesmeisterschaft", "description": "Bayerische Meisterschaft" },
        "national-championship": { "name": "Deutsche Meisterschaft", "description": "Nationale Meisterschaft" },
        "friendly": { "name": "Freundschaftswettkampf", "description": "Freundschaftlicher Vergleich" }
      },
      
      "federation": {
        "name": "Deutscher Turner-Bund",
        "shortName": "DTB",
        "idLabel": "DTB-Nummer"
      },
      
      "safety": {
        "checklist": {
          "mats-placed": "Matten ausreichend und richtig platziert",
          "apparatus-stable": "Geräte fest und stabil",
          "fastenings-checked": "Befestigungen geprüft",
          "chalk-available": "Magnesia vorhanden",
          "first-aid-accessible": "Erste-Hilfe-Kasten zugänglich"
        },
        "emergency": {
          "stop-training": "Bei Verletzung: Training sofort unterbrechen",
          "provide-first-aid": "Erste Hilfe leisten",
          "call-emergency": "Bei schweren Verletzungen: Notruf 112",
          "notify-parents": "Eltern informieren",
          "write-report": "Unfallbericht erstellen"
        }
      },
      
      "attendance": {
        "present": "Anwesend",
        "absent": "Abwesend",
        "excused": "Entschuldigt",
        "late": "Verspätet"
      }
    }
  }
}
```

```json
// messages/en/sports/gymnastics.json
{
  "sports": {
    "gymnastics": {
      "name": "Artistic Gymnastics",
      "shortName": "Gymnastics",
      
      "terminology": {
        "athlete": { "singular": "Gymnast", "plural": "Gymnasts" },
        "trainer": { "singular": "Coach", "plural": "Coaches" },
        "group": { "singular": "Training group", "plural": "Training groups" },
        "session": { "singular": "Practice", "plural": "Practices" }
      },
      
      "categories": {
        "minis": { "name": "Minis", "description": "Playful gymnastics for the youngest" },
        "f-jugend": { "name": "F Youth", "description": "Foundation training (ages 6-8)" },
        "e-jugend": { "name": "E Youth", "description": "Development training (ages 8-10)" },
        "d-jugend": { "name": "D Youth", "description": "Performance development (ages 10-12)" },
        "c-jugend": { "name": "C Youth", "description": "Performance training (ages 12-14)" },
        "b-jugend": { "name": "B Youth", "description": "Competition training (ages 14-16)" },
        "a-jugend": { "name": "A Youth", "description": "High performance training (ages 16-18)" },
        "aktive": { "name": "Senior", "description": "Adult competitive gymnasts" },
        "masters": { "name": "Masters", "description": "Senior gymnastics (30+)" }
      },
      
      "apparatus": {
        "floor": "Floor",
        "vault": "Vault",
        "beam": "Balance Beam",
        "uneven-bars": "Uneven Bars",
        "high-bar": "High Bar",
        "parallel-bars": "Parallel Bars",
        "rings": "Rings",
        "pommel-horse": "Pommel Horse"
      },
      
      "levels": {
        "p1": { "name": "P1", "description": "Beginner compulsory program" },
        "p2": { "name": "P2", "description": "Novice compulsory program" },
        "p3": { "name": "P3", "description": "Advanced beginner" },
        "p4": { "name": "P4", "description": "Lower intermediate" },
        "p5": { "name": "P5", "description": "Intermediate" },
        "p6": { "name": "P6", "description": "Upper intermediate" },
        "p7": { "name": "P7", "description": "Advanced" },
        "p8": { "name": "P8", "description": "Elite program" },
        "lk1": { "name": "Level 1", "description": "Performance class 1" },
        "lk2": { "name": "Level 2", "description": "Performance class 2" },
        "lk3": { "name": "Level 3", "description": "Performance class 3 (Elite)" },
        "bundesliga": { "name": "Bundesliga", "description": "Top league" },
        "masters": { "name": "Masters", "description": "Senior competitions" }
      },
      
      "competitionTypes": {
        "individual": { "name": "Individual Competition", "description": "Individual scoring on all apparatus" },
        "team": { "name": "Team Competition", "description": "Team scoring with drop score" },
        "league": { "name": "League Competition", "description": "League format competition" },
        "club-championship": { "name": "Club Championship", "description": "Internal club championship" },
        "district-championship": { "name": "District Championship", "description": "District level championship" },
        "state-championship": { "name": "State Championship", "description": "State level championship" },
        "national-championship": { "name": "National Championship", "description": "National championship" },
        "friendly": { "name": "Friendly Meet", "description": "Friendly competition" }
      },
      
      "federation": {
        "name": "German Gymnastics Federation",
        "shortName": "DTB",
        "idLabel": "DTB Number"
      },
      
      "safety": {
        "checklist": {
          "mats-placed": "Mats properly placed and sufficient",
          "apparatus-stable": "Apparatus stable and secure",
          "fastenings-checked": "Fastenings checked",
          "chalk-available": "Chalk available",
          "first-aid-accessible": "First aid kit accessible"
        },
        "emergency": {
          "stop-training": "Stop training immediately if injury occurs",
          "provide-first-aid": "Provide first aid",
          "call-emergency": "Call emergency services (112) for serious injuries",
          "notify-parents": "Notify parents",
          "write-report": "Write incident report"
        }
      },
      
      "attendance": {
        "present": "Present",
        "absent": "Absent",
        "excused": "Excused",
        "late": "Late"
      }
    }
  }
}
```

### 5.2 Sport Terminology Hook

```typescript
// lib/i18n/use-sport-terminology.ts
'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useClub } from '@/hooks/use-club';

/**
 * Hook to get translated sport terminology
 * Uses the club's sport ID to load correct translations
 */
export function useSportTerminology() {
  const { club } = useClub();
  const sportId = club?.sportId ?? 'gymnastics';
  const t = useTranslations(`sports.${sportId}`);
  
  return {
    // Sport name
    sportName: t('name'),
    sportShortName: t('shortName'),
    
    // Core terminology
    athlete: {
      singular: t('terminology.athlete.singular'),
      plural: t('terminology.athlete.plural'),
    },
    trainer: {
      singular: t('terminology.trainer.singular'),
      plural: t('terminology.trainer.plural'),
    },
    group: {
      singular: t('terminology.group.singular'),
      plural: t('terminology.group.plural'),
    },
    session: {
      singular: t('terminology.session.singular'),
      plural: t('terminology.session.plural'),
    },
    
    // Helper functions
    getApparatusName: (id: string) => t(`apparatus.${id}`),
    getCategoryName: (id: string) => t(`categories.${id}.name`),
    getCategoryDescription: (id: string) => t(`categories.${id}.description`),
    getLevelName: (id: string) => t(`levels.${id}.name`),
    getLevelDescription: (id: string) => t(`levels.${id}.description`),
    getCompetitionTypeName: (id: string) => t(`competitionTypes.${id}.name`),
    getAttendanceStatus: (status: string) => t(`attendance.${status}`),
    getSafetyChecklistItem: (id: string) => t(`safety.checklist.${id}`),
    getEmergencyProcedure: (id: string) => t(`safety.emergency.${id}`),
    
    // Federation
    federationName: t('federation.name'),
    federationShortName: t('federation.shortName'),
    federationIdLabel: t('federation.idLabel'),
  };
}
```

### 5.3 Usage Example

```tsx
// components/athletes/athlete-card.tsx
'use client';

import { useSportTerminology } from '@/lib/i18n/use-sport-terminology';
import { useTranslations } from 'next-intl';

interface AthleteCardProps {
  athlete: {
    firstName: string;
    lastName: string;
    categoryId: string;
  };
}

export function AthleteCard({ athlete }: AthleteCardProps) {
  const t = useTranslations('athletes');
  const sport = useSportTerminology();
  
  return (
    <div className="card">
      <h3>{athlete.firstName} {athlete.lastName}</h3>
      <p>
        {/* "Turner/in" in German, "Gymnast" in English */}
        {sport.athlete.singular}
      </p>
      <p>
        {/* "E-Jugend" in German, "E Youth" in English */}
        {sport.getCategoryName(athlete.categoryId)}
      </p>
    </div>
  );
}
```

---

## 7. Email Templates

### 7.1 Email Translation Structure

```json
// messages/de/emails.json
{
  "emails": {
    "common": {
      "greeting": "Hallo {name},",
      "regards": "Mit freundlichen Grüßen",
      "team": "Dein ClubCore Team",
      "footer": "Diese E-Mail wurde automatisch versendet. Bitte antworte nicht darauf.",
      "unsubscribe": "E-Mail-Einstellungen ändern"
    },
    
    "verification": {
      "subject": "Bestätige deine E-Mail-Adresse",
      "body": "Bitte klicke auf den folgenden Link, um deine E-Mail-Adresse zu bestätigen:",
      "button": "E-Mail bestätigen",
      "expires": "Dieser Link ist 24 Stunden gültig."
    },
    
    "passwordReset": {
      "subject": "Passwort zurücksetzen",
      "body": "Du hast eine Passwortzurücksetzung angefordert. Klicke auf den folgenden Link:",
      "button": "Passwort zurücksetzen",
      "expires": "Dieser Link ist 1 Stunde gültig.",
      "ignore": "Falls du diese Anfrage nicht gestellt hast, ignoriere diese E-Mail."
    },
    
    "invitation": {
      "subject": "Einladung zu {clubName}",
      "body": "Du wurdest eingeladen, {clubName} auf ClubCore beizutreten.",
      "role": "Deine Rolle: {role}",
      "button": "Einladung annehmen",
      "expires": "Diese Einladung ist 7 Tage gültig."
    },
    
    "sessionReminder": {
      "subject": "Erinnerung: Training morgen",
      "body": "Morgen findet folgendes Training statt:",
      "details": {
        "group": "Gruppe: {group}",
        "time": "Zeit: {time}",
        "location": "Ort: {location}"
      }
    },
    
    "sessionCancelled": {
      "subject": "Training abgesagt: {date}",
      "body": "Das folgende Training wurde leider abgesagt:",
      "reason": "Grund: {reason}"
    }
  }
}
```

### 7.2 Email Service with i18n

```typescript
// lib/email/templates.ts

import { getTranslations } from 'next-intl/server';
import { type Locale } from '@/i18n/config';

export async function getEmailTemplate(
  templateKey: string,
  locale: Locale,
  variables: Record<string, string>
) {
  const t = await getTranslations({ locale, namespace: 'emails' });
  
  // Get template parts
  const subject = interpolate(t(`${templateKey}.subject`), variables);
  const body = interpolate(t(`${templateKey}.body`), variables);
  
  return { subject, body };
}

function interpolate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? '');
}
```

---

## 8. Component Patterns

### 8.1 Server Component

```tsx
// app/[locale]/(app)/athletes/page.tsx

import { getTranslations } from 'next-intl/server';
import { AthletesTable } from './athletes-table';

export default async function AthletesPage() {
  const t = await getTranslations('athletes');
  
  return (
    <div>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">{t('title')}</h1>
          <p className="text-muted-foreground">{t('subtitle')}</p>
        </div>
        <Button>{t('addAthlete')}</Button>
      </div>
      <AthletesTable />
    </div>
  );
}
```

### 8.2 Client Component

```tsx
// components/athletes/athlete-form.tsx
'use client';

import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';

export function AthleteForm() {
  const t = useTranslations('athletes');
  const tCommon = useTranslations('common');
  const form = useForm();
  
  return (
    <form>
      <Input 
        label={t('fields.firstName')}
        {...form.register('firstName')}
      />
      <Input 
        label={t('fields.lastName')}
        {...form.register('lastName')}
      />
      <Select label={t('fields.gender')}>
        <option value="male">{t('gender.male')}</option>
        <option value="female">{t('gender.female')}</option>
        <option value="other">{t('gender.other')}</option>
      </Select>
      
      <div className="flex gap-2">
        <Button variant="outline">{tCommon('actions.cancel')}</Button>
        <Button type="submit">{tCommon('actions.save')}</Button>
      </div>
    </form>
  );
}
```

### 8.3 Date/Time Formatting

```tsx
// components/formatted-date.tsx
'use client';

import { useFormatter, useLocale } from 'next-intl';

export function FormattedDate({ date }: { date: Date | string }) {
  const format = useFormatter();
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return <span>{format.dateTime(dateObj, { dateStyle: 'medium' })}</span>;
}

export function FormattedTime({ time }: { time: string }) {
  const format = useFormatter();
  const [hours, minutes] = time.split(':');
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes));
  
  return <span>{format.dateTime(date, { timeStyle: 'short' })}</span>;
}

export function RelativeTime({ date }: { date: Date }) {
  const format = useFormatter();
  return <span>{format.relativeTime(date)}</span>;
}
```

### 8.4 Language Switcher

```tsx
// components/language-switcher.tsx
'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { locales, localeNames, localeFlags, type Locale } from '@/i18n/config';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  
  const handleChange = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale });
  };
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          {localeFlags[locale as Locale]} {localeNames[locale as Locale]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {locales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onClick={() => handleChange(loc)}
            className={loc === locale ? 'bg-accent' : ''}
          >
            {localeFlags[loc]} {localeNames[loc]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

---

## 9. Adding New Languages

### 9.1 Checklist for New Language

1. **Add locale to config:**
   ```typescript
   // src/i18n/config.ts
   export const locales = ['de', 'en', 'fr'] as const;  // Add 'fr'
   ```

2. **Create message files:**
   ```
   messages/fr/
   ├── common.json
   ├── auth.json
   ├── athletes.json
   ├── sessions.json
   ├── groups.json
   ├── competitions.json
   ├── ai.json
   ├── settings.json
   ├── errors.json
   ├── emails.json
   └── sports/
       └── gymnastics.json   # Sport terminology
   ```

3. **Add sport terminology:**
   - Translate `messages/fr/sports/gymnastics.json`
   - Include all categories, apparatus, levels, competition types
   - Use domain experts for accurate sport terminology

4. **Add locale metadata:**
   ```typescript
   export const localeNames: Record<Locale, string> = {
     de: 'Deutsch',
     en: 'English',
     fr: 'Français',  // Add
   };
   
   export const localeFlags: Record<Locale, string> = {
     de: '🇩🇪',
     en: '🇬🇧',
     fr: '🇫🇷',  // Add
   };
   ```

5. **Update message loader (if needed):**
   - Ensure `src/i18n/request.ts` loads the new locale

6. **Test all pages and email templates**

### 9.2 Translation Workflow

1. Export base English translations as JSON
2. Send to translation service/team
3. Import translated JSON to `messages/{locale}/`
4. Review in context
5. Update sport terminology separately (requires domain expertise)

---

## 10. Related Documents

| Document                           | Purpose                |
| ---------------------------------- | ---------------------- |
| [plan.md](./plan.md)               | Product overview       |
| [roadmap.md](./roadmap.md)         | i18n development tasks |
| [api.md](./api.md)                 | API locale handling    |
| [sport-configs/](./sport-configs/) | Sport terminology      |