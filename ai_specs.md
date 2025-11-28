# ClubCore - AI Features Specification

**Version:** 2.1.1  
**Last Updated:** November 28, 2025  
**AI Provider:** Anthropic Claude API  
**Model:** claude-3-5-sonnet-20241022

---

## 1. Overview

ClubCore's AI features are the core differentiator of the platform. The AI system transforms unstructured trainer feedback into actionable training insights and suggestions, tailored to each sport.

### 1.1 Core AI Features

1. **Insight Extraction**: Parse session notes to identify athlete progress, struggles, and achievements
2. **Training Suggestions**: Generate personalized session plans based on recent insights
3. **Skill Progression Tracking**: Map athlete progress to sport-specific skill trees
4. **Natural Language Queries**: Answer questions about athlete history and trends

### 1.2 Design Principles

- **Sport-Specific Knowledge**: AI has deep understanding of gymnastics (and later, other sports)
- **Evidence-Based**: Suggestions based on curated knowledge base, not hallucination
- **Trainer Empowerment**: AI assists, never replaces trainer judgment
- **Privacy-First**: No athlete data sent to external APIs beyond Anthropic
- **Transparent**: Reasoning is always explained
- **Locale-Aware**: AI prompts and outputs respect user's language preference

### 1.3 Sport-Specific Focus

The AI system is designed to understand each sport deeply:

| Sport       | Knowledge Includes                                        |
| ----------- | --------------------------------------------------------- |
| Gymnastics  | Apparatus, skill progressions, P-Stufen, common struggles |
| (Future)    | Volleyball, swimming, athletics, etc.                     |

This is what separates ClubCore from generic solutions - our AI understands that a "Flick-Flack" is a prerequisite for a "Salto rückwärts" and can suggest appropriate drills.

### 1.3 Internationalization (i18n)

The AI system supports multiple languages:

| Aspect              | Implementation                             |
| ------------------- | ------------------------------------------ |
| **Input Notes**     | Trainers write in their preferred language |
| **Skill Knowledge** | Skill definitions use translation keys     |
| **AI Prompts**      | Generated dynamically per user locale      |
| **AI Output**       | Content generated in user's language       |
| **Stored Insights** | Stored in the language they were generated |

**Supported Languages:** German (de), English (en)

**How locale is determined:**
1. User's `locale` preference from database
2. `Accept-Language` header as fallback
3. Default: German (de)

---

## 2. Knowledge Architecture

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                        AI Knowledge Architecture                              │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │                    STATIC KNOWLEDGE (Curated)                            │ │
│  │                                                                          │ │
│  │  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐                │ │
│  │  │ Skill Trees   │  │ Common        │  │ Training      │                │ │
│  │  │               │  │ Struggles     │  │ Principles    │                │ │
│  │  │ • Floor       │  │               │  │               │                │ │
│  │  │ • Beam        │  │ • Balance     │  │ • Progressive │                │ │
│  │  │ • Vault       │  │ • Strength    │  │ • Age-approp. │                │ │
│  │  │ • Bars        │  │ • Fear        │  │ • Safety      │                │ │
│  │  └───────────────┘  └───────────────┘  └───────────────┘                │ │
│  │                                                                          │ │
│  │  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐                │ │
│  │  │ Drills &      │  │ Equipment     │  │ Safety        │                │ │
│  │  │ Exercises     │  │ Requirements  │  │ Guidelines    │                │ │
│  │  └───────────────┘  └───────────────┘  └───────────────┘                │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                      │                                        │
│                                      ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │                    DYNAMIC CONTEXT (From Database)                       │ │
│  │                                                                          │ │
│  │  • Athlete profiles (age, skill level, medical notes)                   │ │
│  │  • Recent session notes (last 5-10 sessions)                            │ │
│  │  • Historical insights (achievements, struggles)                         │ │
│  │  • Group composition                                                     │ │
│  │  • Available equipment                                                   │ │
│  │  • Upcoming competitions                                                 │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                      │                                        │
│                                      ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │                    AI PROMPT CONSTRUCTION                                │ │
│  │                                                                          │ │
│  │  System Prompt: Sport knowledge + training principles                    │ │
│  │  Context: Department + group + athletes + recent history                 │ │
│  │  Task: Specific request (suggest, extract, analyze)                      │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                      │                                        │
│                                      ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │                    CLAUDE API                                            │ │
│  │                                                                          │ │
│  │  Model: claude-3-5-sonnet-20241022                                       │ │
│  │  Temperature: 0.7 (creative but grounded)                                │ │
│  │  Max Tokens: 4000 (for suggestions)                                      │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                      │                                        │
│                                      ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │                    STRUCTURED OUTPUT                                     │ │
│  │                                                                          │ │
│  │  • TrainingSuggestion (JSON schema validated)                           │ │
│  │  • AIInsight[] (stored in database)                                     │ │
│  │  • Reasoning (always included for transparency)                          │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Skill Knowledge Base

### 3.1 Structure

The skill knowledge base is the core intellectual property of ClubCore. It's curated by experts and stored as TypeScript data files.

```typescript
// lib/knowledge/types.ts

export interface SkillDefinition {
  id: string;                    // Unique identifier (used as translation key)
  category: SkillCategory;       // Apparatus/category ID
  difficulty: number;            // 1-10 scale
  
  // Progression
  prerequisites: string[];       // Required skill IDs
  leadsTo: string[];            // Skills this enables
  
  // Teaching points (translation keys)
  keyPoints: string[];          // e.g., ["skills.handstand.keyPoints.tightBody", ...]
  commonMistakes: string[];     // e.g., ["skills.handstand.mistakes.hollowBack", ...]
  
  // Struggle mapping
  commonStruggles: {
    [struggleType: string]: {
      causes: string[];         // Translation keys
      drills: DrillReference[];
      cues: string[];           // Coaching cue translation keys
    };
  };
  
  // Safety
  spotting: {
    required: boolean;
    position: string;           // Translation key
    technique: string;          // Translation key
    riskFactors: string[];      // Translation keys
  };
  
  // Requirements
  equipment: string[];          // Equipment IDs
  spaceRequired: string;        // "mat", "full_floor", etc.
  
  // Age appropriateness
  ageAppropriate: {
    minAge: number;
    prerequisites: string[];    // Non-skill prerequisites (translation keys)
  };
  
  // Conditioning requirements
  strengthRequirements: {
    muscleGroups: string[];     // Muscle group IDs
    minimumStrength: string;    // Translation key
  };
  
  // Competition
  competitionValue?: {
    level: string;              // "p1", "p2", etc.
    points: number;
  };
}

export interface DrillReference {
  id: string;                   // Drill ID (used as translation key)
  duration: number;             // minutes
  equipment?: string[];         // Equipment IDs
  spotterRequired?: boolean;
  progressions?: string[];      // Drill IDs (easier → harder)
}

// Apparatus categories use English IDs that map to translations
export type SkillCategory = 
  | 'floor'           // maps to sports.gymnastics.apparatus.floor
  | 'beam'            // maps to sports.gymnastics.apparatus.beam
  | 'vault'           // maps to sports.gymnastics.apparatus.vault
  | 'uneven-bars'     // maps to sports.gymnastics.apparatus.uneven-bars
  | 'high-bar'        // maps to sports.gymnastics.apparatus.high-bar
  | 'parallel-bars'   // maps to sports.gymnastics.apparatus.parallel-bars
  | 'rings'           // maps to sports.gymnastics.apparatus.rings
  | 'pommel-horse'    // maps to sports.gymnastics.apparatus.pommel-horse
  | 'strength'        // maps to sports.gymnastics.apparatus.strength
  | 'flexibility';    // maps to sports.gymnastics.apparatus.flexibility
```

### 3.2 Example Skill Entry

```typescript
// lib/knowledge/gymnastics/skills/handstand.ts

export const handstandSkill: SkillDefinition = {
  id: 'handstand',
  category: 'floor',
  difficulty: 3,
  
  prerequisites: ['plank-hold-30s', 'wall-handstand'],
  leadsTo: ['handstand-forward-roll', 'press-handstand', 'handstand-pirouette'],
  
  // Translation keys - actual text loaded from messages/{locale}/skills/handstand.json
  keyPoints: [
    'skills.handstand.keyPoints.tightBody',
    'skills.handstand.keyPoints.shouldersStacked',
    'skills.handstand.keyPoints.eyesOnHands',
    'skills.handstand.keyPoints.legsClosed',
    'skills.handstand.keyPoints.coreEngaged',
  ],
  
  commonMistakes: [
    'skills.handstand.mistakes.hollowBack',
    'skills.handstand.mistakes.shouldersNotPushed',
    'skills.handstand.mistakes.lookingForward',
    'skills.handstand.mistakes.legsApart',
  ],
  
  commonStruggles: {
    'balance': {
      causes: [
        'skills.handstand.struggles.balance.causes.weakTension',
        'skills.handstand.struggles.balance.causes.shoulderPosition',
        'skills.handstand.struggles.balance.causes.fear',
        'skills.handstand.struggles.balance.causes.fingerStrength',
      ],
      drills: [
        {
          id: 'wall-handstand-hold',
          duration: 5,
          spotterRequired: false,
          progressions: ['wall-handstand-taps', 'freestanding-handstand'],
        },
        {
          id: 'handstand-shoulder-touches',
          duration: 3,
          spotterRequired: true,
        },
      ],
      cues: [
        'skills.handstand.struggles.balance.cues.pushFloor',
        'skills.handstand.struggles.balance.cues.squeezeEars',
        'skills.handstand.struggles.balance.cues.tightCore',
      ],
    },
    // ... more struggle types
  },
  
  spotting: {
    required: false,
    position: 'skills.handstand.spotting.position',
    technique: 'skills.handstand.spotting.technique',
    riskFactors: [
      'skills.handstand.spotting.risks.fallingOver',
      'skills.handstand.spotting.risks.wristStrain',
    ],
  },
  
  equipment: ['mat'],
  spaceRequired: 'mat',
  
  ageAppropriate: {
    minAge: 5,
    prerequisites: ['skills.handstand.prereqs.armStrength'],
  },
  
  strengthRequirements: {
    muscleGroups: ['shoulders', 'core', 'wrists'],
    minimumStrength: 'skills.handstand.strength.minimum',
  },
  
  competitionValue: {
    level: 'p1',
    points: 0.5,
  },
};
```

### 3.3 Skill Translation File

```json
// messages/de/skills/handstand.json
{
  "skills": {
    "handstand": {
      "name": "Handstand",
      "keyPoints": {
        "tightBody": "Enger Körper von Fingerspitzen bis Zehenspitzen",
        "shouldersStacked": "Schultern über den Händen gestapelt",
        "eyesOnHands": "Blick auf die Hände gerichtet",
        "legsClosed": "Beine geschlossen, Zehenspitzen gestreckt",
        "coreEngaged": "Bauch und Gesäß angespannt"
      },
      "mistakes": {
        "hollowBack": "Hohlkreuz (Bananenform)",
        "shouldersNotPushed": "Schultern nicht durchgedrückt",
        "lookingForward": "Blick nach vorne statt auf die Hände",
        "legsApart": "Beine gespreizt oder angewinkelt"
      },
      "struggles": {
        "balance": {
          "causes": {
            "weakTension": "Schwache Körperspannung",
            "shoulderPosition": "Schulterposition nicht korrekt",
            "fear": "Angst vor dem Umfallen",
            "fingerStrength": "Fehlende Fingerkraft zum Korrigieren"
          },
          "cues": {
            "pushFloor": "Drück den Boden weg!",
            "squeezeEars": "Ohren zwischen die Arme!",
            "tightCore": "Bauch fest anspannen!"
          }
        }
      },
      "spotting": {
        "position": "Seitlich neben dem Turner",
        "technique": "Eine Hand an Hüfte, eine am Oberschenkel",
        "risks": {
          "fallingOver": "Umfallen nach vorne oder hinten",
          "wristStrain": "Überbelastung der Handgelenke"
        }
      },
      "prereqs": {
        "armStrength": "Kann eigenes Körpergewicht kurz auf Händen tragen"
      },
      "strength": {
        "minimum": "Plank 30 Sekunden halten"
      }
    }
  }
}
```

```json
// messages/en/skills/handstand.json
{
  "skills": {
    "handstand": {
      "name": "Handstand",
      "keyPoints": {
        "tightBody": "Tight body line from fingertips to toes",
        "shouldersStacked": "Shoulders stacked over hands",
        "eyesOnHands": "Eyes focused on hands",
        "legsClosed": "Legs together, toes pointed",
        "coreEngaged": "Core and glutes engaged"
      },
      "mistakes": {
        "hollowBack": "Hollow back (banana shape)",
        "shouldersNotPushed": "Shoulders not pushed through",
        "lookingForward": "Looking forward instead of at hands",
        "legsApart": "Legs apart or bent"
      },
      "struggles": {
        "balance": {
          "causes": {
            "weakTension": "Weak body tension",
            "shoulderPosition": "Incorrect shoulder position",
            "fear": "Fear of falling over",
            "fingerStrength": "Lacking finger strength for corrections"
          },
          "cues": {
            "pushFloor": "Push the floor away!",
            "squeezeEars": "Squeeze your ears with your arms!",
            "tightCore": "Tighten your core!"
          }
        }
      },
      "spotting": {
        "position": "Standing to the side of the gymnast",
        "technique": "One hand on hip, one on upper thigh",
        "risks": {
          "fallingOver": "Falling forward or backward",
          "wristStrain": "Wrist strain from overload"
        }
      },
      "prereqs": {
        "armStrength": "Can briefly support body weight on hands"
      },
      "strength": {
        "minimum": "Hold plank for 30 seconds"
      }
    }
  }
}
```

### 3.4 Knowledge Base Files

```
lib/knowledge/
├── types.ts                    # Type definitions
├── gymnastics/
│   ├── index.ts               # Export all
│   ├── config.ts              # Sport configuration
│   ├── skills/
│   │   ├── index.ts
│   │   ├── floor/             # Floor skills (skill IDs only)
│   │   │   ├── handstand.ts
│   │   │   ├── cartwheel.ts
│   │   │   ├── roundoff.ts
│   │   │   └── ...
│   │   ├── beam/              # Beam skills
│   │   ├── vault/             # Vault skills
│   │   ├── uneven-bars/       # Bars skills (women)
│   │   ├── high-bar/          # High bar skills
│   │   └── strength/          # Conditioning
│   ├── drills/
│   │   ├── index.ts
│   │   ├── warmup.ts
│   │   ├── conditioning.ts
│   │   └── flexibility.ts
│   └── safety.ts              # Safety guidelines
└── index.ts                    # Main export
```

---

## 4. Insight Extraction

### 4.1 Process Flow

```
┌─────────────────┐
│  Trainer Note   │
│  (unstructured) │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    INSIGHT EXTRACTION                            │
│                                                                  │
│  Input:                                                          │
│  "Heute haben wir Handstand geübt. Lisa hat große Fortschritte  │
│   gemacht - sie kann jetzt 5 Sekunden frei stehen! Max kämpft   │
│   noch mit der Balance, braucht mehr Kernkraft-Training."       │
│                                                                  │
│  Process:                                                        │
│  1. Identify mentioned athletes                                  │
│  2. Match skills mentioned to skill database                     │
│  3. Classify observations (achievement, struggle, observation)  │
│  4. Extract specific details (durations, counts, etc.)           │
│  5. Link struggles to known struggle types                       │
└─────────────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTRACTED INSIGHTS                            │
│                                                                  │
│  [                                                               │
│    {                                                             │
│      athleteId: "clp-lisa",                                      │
│      category: "achievement",                                    │
│      skillId: "handstand",                                       │
│      content: "Kann jetzt 5 Sekunden im freien Handstand",      │
│      confidence: 0.95                                            │
│    },                                                            │
│    {                                                             │
│      athleteId: "clp-max",                                       │
│      category: "struggle",                                       │
│      skillId: "handstand",                                       │
│      struggleType: "balance",                                    │
│      content: "Kämpft mit Balance, Kernkraft-Defizit",          │
│      confidence: 0.90                                            │
│    }                                                             │
│  ]                                                               │
└─────────────────────────────────────────────────────────────────┘
```

### 4.2 Insight Categories

| Category            | Description                         | Example (DE)                  | Example (EN)                    |
| ------------------- | ----------------------------------- | ----------------------------- | ------------------------------- |
| `achievement`       | Successfully learned/improved skill | "Lisa kann jetzt frei stehen" | "Lisa can now stand freely"     |
| `struggle`          | Difficulty with specific aspect     | "Max kämpft mit Balance"      | "Max struggles with balance"    |
| `skill_progress`    | Progress toward a skill             | "Handstand wird stabiler"     | "Handstand getting more stable" |
| `behavior`          | Behavioral observation              | "War heute sehr motiviert"    | "Was very motivated today"      |
| `injury`            | Injury or physical issue            | "Hat Schmerzen im Handgelenk" | "Has pain in wrist"             |
| `group_observation` | Group-level observation             | "Gruppe war unkonzentriert"   | "Group was unfocused"           |

### 4.3 Locale-Aware Prompt Template

The AI prompts are generated dynamically based on user locale. The prompt function accepts a locale parameter.

```typescript
// lib/ai/prompts/extract-insights.ts
import { getTranslations } from 'next-intl/server';

// Prompt templates by locale
const PROMPT_TEMPLATES = {
  de: {
    role: 'Du bist ein Experte für {sport} und analysierst Trainingsnotizen.',
    task: 'Extrahiere strukturierte Erkenntnisse aus der folgenden Trainingsnotiz.',
    athletes: 'Athleten in dieser Gruppe',
    skills: 'Bekannte Fertigkeiten',
    note: 'Trainingsnotiz',
    format: 'Ausgabeformat',
    rules: 'Regeln',
    rulesList: [
      'Extrahiere NUR explizit erwähnte Informationen',
      'Ordne Athletennamen den IDs zu',
      'Verknüpfe mit bekannten Skills wenn eindeutig',
      'Setze confidence basierend auf Klarheit der Information',
      'Gruppenbeobachtungen haben athleteId: null',
    ],
  },
  en: {
    role: 'You are an expert in {sport} and analyze training notes.',
    task: 'Extract structured insights from the following training note.',
    athletes: 'Athletes in this group',
    skills: 'Known skills',
    note: 'Training note',
    format: 'Output format',
    rules: 'Rules',
    rulesList: [
      'Extract ONLY explicitly mentioned information',
      'Map athlete names to their IDs',
      'Link to known skills when unambiguous',
      'Set confidence based on clarity of information',
      'Group observations have athleteId: null',
    ],
  },
};

export function buildInsightExtractionPrompt(
  note: string,
  athletes: AthleteContext[],
  sportKnowledge: SportKnowledge,
  locale: 'de' | 'en' = 'de'
): string {
  const t = PROMPT_TEMPLATES[locale];
  
  return `${t.role.replace('{sport}', sportKnowledge.localizedName)}

## ${t.task}

## ${t.athletes}
${athletes.map(a => `- ${a.firstName} ${a.lastName} (ID: ${a.id})`).join('\n')}

## ${t.skills}
${sportKnowledge.skillSummary}

## ${t.note}
"${note}"

## ${t.format}
Respond ONLY with a JSON array of insights:
[
  {
    "athleteId": "ID or null for group observation",
    "athleteName": "First name",
    "category": "achievement|struggle|skill_progress|behavior|injury|group_observation",
    "skillId": "Skill ID from list or null",
    "struggleType": "balance|strength|fear|technique|null",
    "content": "Brief, concise description of insight (in ${locale === 'de' ? 'German' : 'English'})",
    "confidence": 0.0-1.0
  }
]

## ${t.rules}
${t.rulesList.map((r, i) => `${i + 1}. ${r}`).join('\n')}`;
}
```

---

## 5. Training Suggestions

### 5.1 Generation Process

```
┌─────────────────────────────────────────────────────────────────┐
│                    INPUT COLLECTION                              │
│                                                                  │
│  1. Recent session notes (last 5 sessions)                       │
│  2. Extracted insights for each athlete                          │
│  3. Group composition (ages, skill levels)                       │
│  4. Upcoming competitions (if any)                               │
│  5. Session focus areas (from trainer)                           │
│  6. Available equipment                                          │
│  7. Session duration                                             │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    CONTEXT BUILDING                              │
│                                                                  │
│  For each athlete with struggles:                                │
│  → Look up struggle in skill knowledge base                      │
│  → Get recommended drills                                        │
│  → Check prerequisites                                           │
│                                                                  │
│  For group:                                                      │
│  → Identify common focus areas                                   │
│  → Consider age-appropriate progressions                         │
│  → Plan station rotations if mixed levels                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    AI GENERATION                                 │
│                                                                  │
│  Claude generates:                                               │
│  1. Structured session plan (warmup, main, conditioning, cool)  │
│  2. Individual focus for each athlete                            │
│  3. Reasoning for suggestions                                    │
│  4. Alternative approaches                                       │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    OUTPUT VALIDATION                             │
│                                                                  │
│  1. Parse JSON output                                            │
│  2. Validate against schema                                      │
│  3. Verify skill IDs exist                                       │
│  4. Check drill references                                       │
│  5. Store in database                                            │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 Output Schema

```typescript
// lib/ai/types/suggestion.ts

export interface TrainingSuggestion {
  sessionPlan: SessionPlan;
  individualFocus: IndividualFocus[];
  reasoning: string;
  confidence: 'high' | 'medium' | 'low';
  alternativeApproaches: string[];
  warnings?: string[];  // Safety concerns, equipment issues, etc.
}

export interface SessionPlan {
  totalDuration: number;  // minutes
  
  warmup: SessionBlock & {
    focusArea: string;
    games?: string[];  // Warm-up games for younger groups
  };
  
  mainBlock: SessionBlock & {
    skills: SkillWork[];
    stations?: Station[];  // For station training
  };
  
  conditioning: SessionBlock & {
    muscleGroups: string[];
    circuits?: Circuit[];
  };
  
  cooldown: SessionBlock & {
    stretches: string[];
    mentalComponent?: string;  // Visualization, goal setting, etc.
  };
}

export interface SessionBlock {
  duration: number;
  exercises: Exercise[];
  notes?: string;
}

export interface Exercise {
  id?: string;           // Reference to known drill
  name: string;
  description: string;
  duration: number;
  reps?: number;
  sets?: number;
  equipment?: string[];
  spotterRequired?: boolean;
  modifications?: {
    easier: string;
    harder: string;
  };
  safetyNotes?: string;
}

export interface SkillWork {
  skillId: string;
  skillName: string;
  duration: number;
  drills: Exercise[];
  progressions: string[];
  commonMistakesToWatch: string[];
}

export interface Station {
  name: string;
  duration: number;
  equipment: string[];
  exercises: Exercise[];
  supervision: 'required' | 'recommended' | 'none';
}

export interface Circuit {
  name: string;
  rounds: number;
  restBetweenRounds: number;
  exercises: (Exercise & { order: number })[];
}

export interface IndividualFocus {
  athleteId: string;
  athleteName: string;
  currentLevel: string;
  focusAreas: string[];
  specificDrills: string[];
  modifications: string[];
  encouragement: string;
  watchFor: string[];  // Things trainer should observe
}
```

### 5.3 Locale-Aware Prompt Template

```typescript
// lib/ai/prompts/generate-suggestion.ts

const SUGGESTION_TEMPLATES = {
  de: {
    role: 'Du bist ein erfahrener Trainer für {sport} und erstellst einen Trainingsplan.',
    info: 'Trainingsinformationen',
    group: 'Gruppe',
    date: 'Datum',
    duration: 'Dauer',
    location: 'Ort',
    focus: 'Schwerpunkte',
    competition: 'WICHTIG: Wettkampf am {date}: {name}',
    athletes: 'Athleten',
    years: 'Jahre',
    level: 'Aktuelles Level',
    insights: 'Letzte Erkenntnisse',
    equipment: 'Verfügbare Ausrüstung',
    drills: 'Bekannte Übungen und Progressionen',
    task: 'Deine Aufgabe',
    taskDesc: 'Erstelle einen strukturierten Trainingsplan im folgenden JSON-Format',
    reasoning: 'Erklärung deiner Entscheidungen',
    rules: 'Wichtige Regeln',
    rulesList: [
      'Berücksichtige die individuellen Stärken und Schwächen jedes Athleten',
      'Baue auf den letzten Trainingserkenntnissen auf',
      'Achte auf altersgerechte Progression',
      'Stelle Sicherheit immer an erste Stelle',
      'Plane Hilfestellungen für schwierige Elemente ein',
      'Gib positive, motivierende Hinweise für jeden Athleten',
    ],
    competitionRule: 'Bereite spezifisch auf den Wettkampf vor!',
  },
  en: {
    role: 'You are an experienced {sport} coach creating a training plan.',
    info: 'Training Information',
    group: 'Group',
    date: 'Date',
    duration: 'Duration',
    location: 'Location',
    focus: 'Focus areas',
    competition: 'IMPORTANT: Competition on {date}: {name}',
    athletes: 'Athletes',
    years: 'years old',
    level: 'Current level',
    insights: 'Recent insights',
    equipment: 'Available equipment',
    drills: 'Known exercises and progressions',
    task: 'Your task',
    taskDesc: 'Create a structured training plan in the following JSON format',
    reasoning: 'Explanation of your decisions',
    rules: 'Important rules',
    rulesList: [
      'Consider individual strengths and weaknesses of each athlete',
      'Build upon recent training insights',
      'Ensure age-appropriate progression',
      'Always prioritize safety',
      'Plan spotting for difficult elements',
      'Give positive, motivating feedback for each athlete',
    ],
    competitionRule: 'Prepare specifically for the competition!',
  },
};

export function buildSuggestionPrompt(
  context: SuggestionContext,
  locale: 'de' | 'en' = 'de'
): string {
  const t = SUGGESTION_TEMPLATES[locale];
  
  return `${t.role.replace('{sport}', context.localizedSportName)}

## ${t.info}
- ${t.group}: ${context.groupName}
- ${t.date}: ${context.date}
- ${t.duration}: ${context.duration} ${locale === 'de' ? 'Minuten' : 'minutes'}
- ${t.location}: ${context.location}
- ${t.focus}: ${context.focusAreas.join(', ')}
${context.upcomingCompetition ? `- ${t.competition.replace('{date}', context.upcomingCompetition.date).replace('{name}', context.upcomingCompetition.name)}` : ''}

## ${t.athletes}
${context.athletes.map(a => `
### ${a.firstName} (${a.age} ${t.years})
- ${t.level}: ${a.currentLevel}
- ${t.insights}:
${a.recentInsights.map(i => `  - [${i.category}] ${i.content}`).join('\n')}
`).join('\n')}

## ${t.equipment}
${context.equipment.join(', ')}

## ${t.drills}
${context.relevantDrills}

## ${t.task}
${t.taskDesc}:

{
  "sessionPlan": {
    "totalDuration": ${context.duration},
    "warmup": { "duration": 15, "focusArea": "string", "exercises": [...] },
    "mainBlock": { "duration": 75, "skills": [...] },
    "conditioning": { "duration": 15, "muscleGroups": [...], "exercises": [...] },
    "cooldown": { "duration": 10, "stretches": [...], "exercises": [...] }
  },
  "individualFocus": [
    { "athleteId": "...", "athleteName": "...", "focusAreas": [...], "modifications": [...], "encouragement": "..." }
  ],
  "reasoning": "${t.reasoning}",
  "confidence": "high|medium|low",
  "alternativeApproaches": [...]
}

## ${t.rules}
${t.rulesList.map((r, i) => `${i + 1}. ${r}`).join('\n')}
${context.upcomingCompetition ? `${t.rulesList.length + 1}. ${t.competitionRule}` : ''}`;
}
```

---

## 6. API Integration

### 6.1 Claude API Configuration

```typescript
// lib/ai/client.ts

import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const AI_CONFIG = {
  model: 'claude-3-5-sonnet-20241022',
  maxTokens: {
    insightExtraction: 2000,
    trainingSuggestion: 4000,
    query: 1000,
  },
  temperature: {
    insightExtraction: 0.3,  // More deterministic
    trainingSuggestion: 0.7, // More creative
    query: 0.5,
  },
};

export async function generateCompletion(
  systemPrompt: string,
  userPrompt: string,
  config: Partial<typeof AI_CONFIG> = {}
): Promise<string> {
  const response = await anthropic.messages.create({
    model: config.model ?? AI_CONFIG.model,
    max_tokens: config.maxTokens ?? 2000,
    temperature: config.temperature ?? 0.5,
    system: systemPrompt,
    messages: [
      { role: 'user', content: userPrompt }
    ],
  });
  
  return response.content[0].type === 'text' 
    ? response.content[0].text 
    : '';
}
```

### 6.2 Rate Limiting

```typescript
// lib/ai/rate-limit.ts

import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL!,
  token: process.env.UPSTASH_REDIS_TOKEN!,
});

// Free tier: 20 AI requests per day per club
// Pro tier: 200 AI requests per day per club
export const aiRateLimiter = {
  free: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, '1 d'),
    prefix: 'ai:free',
  }),
  pro: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(200, '1 d'),
    prefix: 'ai:pro',
  }),
};

export async function checkAIRateLimit(
  clubId: string,
  isPro: boolean
): Promise<{ success: boolean; remaining: number }> {
  const limiter = isPro ? aiRateLimiter.pro : aiRateLimiter.free;
  const result = await limiter.limit(clubId);
  return { success: result.success, remaining: result.remaining };
}
```

### 6.3 Error Handling

```typescript
// lib/ai/errors.ts

export class AIError extends Error {
  constructor(
    message: string,
    public code: AIErrorCode,
    public retryable: boolean = false
  ) {
    super(message);
    this.name = 'AIError';
  }
}

export enum AIErrorCode {
  RATE_LIMITED = 'RATE_LIMITED',
  INVALID_RESPONSE = 'INVALID_RESPONSE',
  API_ERROR = 'API_ERROR',
  CONTEXT_TOO_LONG = 'CONTEXT_TOO_LONG',
  NO_ATHLETES = 'NO_ATHLETES',
  PARSE_ERROR = 'PARSE_ERROR',
}

export function handleAnthropicError(error: unknown): AIError {
  if (error instanceof Anthropic.RateLimitError) {
    return new AIError(
      'AI rate limit exceeded. Please try again later.',
      AIErrorCode.RATE_LIMITED,
      true
    );
  }
  // ... handle other error types
}
```

---

## 7. Feedback Loop

### 7.1 Trainer Feedback

Trainers can rate and provide feedback on AI suggestions:

```typescript
interface SuggestionFeedback {
  suggestionId: string;
  wasUsed: boolean;           // Did they use any part?
  rating: 1 | 2 | 3 | 4 | 5; // Overall quality
  feedback?: string;          // Free-text feedback
  usedExercises?: string[];   // Which exercises were used
  modifiedExercises?: {       // What was changed
    exerciseId: string;
    modification: string;
  }[];
}
```

### 7.2 Learning from Feedback

Future iterations will:
1. Analyze which suggestions are used vs. ignored
2. Identify patterns in modifications
3. Adjust prompts based on trainer preferences
4. Improve skill-to-drill mappings

---

## 8. Privacy & Security

### 8.1 Data Sent to Claude API

Only anonymized/necessary data:
- Athlete first names only (no last names, no IDs outside ClubCore)
- Ages (not birthdates)
- Skill observations (no medical details)
- No parent information
- No contact information

### 8.2 Data Retention

- API requests are not stored by Anthropic (per API agreement)
- Generated suggestions stored in ClubCore database
- Insights linked to athletes for history

### 8.3 Audit Trail

All AI operations are logged:
```typescript
interface AIAuditLog {
  id: string;
  clubId: string;
  userId: string;
  operation: 'extract_insights' | 'generate_suggestion' | 'query';
  inputTokens: number;
  outputTokens: number;
  durationMs: number;
  success: boolean;
  error?: string;
  timestamp: Date;
}
```

---

## 9. Future Enhancements

### 9.1 Planned Features

1. **Voice Notes**: Transcribe and analyze spoken trainer notes
2. **Video Analysis**: Basic form feedback from uploaded videos
3. **Predictive Insights**: Identify injury risk patterns
4. **Cross-Athlete Analysis**: "Lisa struggled like Max did last month"
5. **Competition Prep**: Automated competition-specific training plans
6. **Parent Reports**: AI-generated progress summaries

### 9.2 Model Evolution

As models improve:
- Increase context window for longer history
- Add multimodal capabilities (video analysis)
- Fine-tune on gymnastics-specific corpus (if beneficial)

---

## 10. Related Documents

| Document                                                     | Purpose                     |
| ------------------------------------------------------------ | --------------------------- |
| [plan.md](./plan.md)                                         | Product overview            |
| [schema.md](./schema.md)                                     | Database models for AI data |
| [api.md](./api.md)                                           | AI API endpoints            |
| [sport-configs/gymnastics.ts](./sport-configs/gymnastics.ts) | Sport configuration         |