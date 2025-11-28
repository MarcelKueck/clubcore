/**
 * ClubCore - Gymnastics Sport Configuration
 * 
 * ClubCore is a sport department management platform. Each sport has its own
 * configuration file that defines the structure and terminology for that sport.
 * 
 * This file defines the STRUCTURE and DATA for gymnastics departments.
 * All display strings are IDs that map to translations in the i18n system.
 * 
 * @see i18n-spec.md for translation architecture
 * @see messages/{locale}/sports/gymnastics.json for translations
 */

// =============================================================================
// TYPE DEFINITIONS (Shared across all sports)
// =============================================================================

export interface SportConfig {
  /** Unique sport identifier */
  id: string;
  
  /** Country code for federation (ISO 3166-1 alpha-2) */
  country: string;
  
  /** Age/skill categories */
  categories: Category[];
  
  /** Apparatus/equipment types */
  apparatus: Apparatus[];
  
  /** Competition formats */
  competitionTypes: CompetitionType[];
  
  /** Federation requirements */
  federation: FederationConfig;
  
  /** Training defaults */
  training: TrainingConfig;
  
  /** Safety requirements */
  safety: SafetyConfig;
  
  /** Scoring system type */
  scoringSystem: 'points' | 'placement' | 'time' | 'custom';
}

export interface Category {
  /** Unique identifier (used as translation key) */
  id: string;
  
  /** Minimum age (inclusive), undefined = no minimum */
  minAge?: number;
  
  /** Maximum age (inclusive), undefined = no maximum */
  maxAge?: number;
  
  /** Gender restriction */
  gender: 'male' | 'female' | 'mixed';
  
  /** Competition levels available for this category */
  competitionLevels: string[];
  
  /** Sort order for display */
  order: number;
}

export interface Apparatus {
  /** Unique identifier (used as translation key) */
  id: string;
  
  /** Gender restriction */
  gender: 'male' | 'female' | 'both';
  
  /** Competition order */
  order: number;
  
  /** Maximum possible score (if applicable) */
  maxScore?: number;
  
  /** Emoji icon for UI */
  icon: string;
  
  /** Whether spotter is typically required */
  spotterRequired: boolean;
}

export interface CompetitionType {
  /** Unique identifier (used as translation key) */
  id: string;
  
  /** Whether this is a team competition */
  isTeam: boolean;
  
  /** Team size constraints (if team competition) */
  teamSize?: { min: number; max: number };
  
  /** Sort order for display */
  order: number;
}

export interface CompetitionLevel {
  /** Unique identifier (used as translation key) */
  id: string;
  
  /** Minimum age for this level */
  minAge?: number;
  
  /** Maximum age for this level */
  maxAge?: number;
  
  /** Sort order (lower = easier) */
  order: number;
}

export interface FederationConfig {
  /** Federation identifier */
  id: string;
  
  /** Country code */
  country: string;
  
  /** Official website */
  website: string;
  
  /** Whether federation ID is required for athletes */
  idRequired: boolean;
  
  /** Regex pattern for ID validation */
  idPattern: RegExp;
  
  /** Example ID for UI hints */
  idExample: string;
}

export interface TrainingConfig {
  /** Typical session duration range in minutes */
  sessionDuration: { min: number; max: number; default: number };
  
  /** Warmup duration range in minutes */
  warmupDuration: { min: number; max: number; default: number };
  
  /** Cooldown duration range in minutes */
  cooldownDuration: { min: number; max: number; default: number };
  
  /** Recommended maximum group size */
  maxGroupSize: number;
  
  /** Recommended trainer to athlete ratio */
  trainerRatio: { athletes: number; trainers: number };
  
  /** Minimum age for competitive training */
  minCompetitiveAge: number;
}

export interface SafetyConfig {
  /** Apparatus IDs that require spotters */
  spotterRequiredApparatus: string[];
  
  /** Equipment check items (translation keys) */
  equipmentChecklist: string[];
  
  /** Whether first aid certification is required for trainers */
  firstAidRequired: boolean;
  
  /** Emergency procedure keys (for translation) */
  emergencyProcedures: string[];
}

// =============================================================================
// GYMNASTICS CONFIGURATION
// =============================================================================

export const gymnasticsConfig: SportConfig = {
  id: 'gymnastics',
  country: 'DE',
  scoringSystem: 'points',
  
  // ---------------------------------------------------------------------------
  // AGE/SKILL CATEGORIES
  // Category IDs map to translations: sports.gymnastics.categories.{id}
  // ---------------------------------------------------------------------------
  categories: [
    {
      id: 'minis',
      maxAge: 6,
      gender: 'mixed',
      competitionLevels: [],
      order: 0,
    },
    {
      id: 'f-jugend',
      minAge: 6,
      maxAge: 8,
      gender: 'mixed',
      competitionLevels: ['p1', 'p2'],
      order: 1,
    },
    {
      id: 'e-jugend',
      minAge: 8,
      maxAge: 10,
      gender: 'mixed',
      competitionLevels: ['p1', 'p2', 'p3', 'p4'],
      order: 2,
    },
    {
      id: 'd-jugend',
      minAge: 10,
      maxAge: 12,
      gender: 'mixed',
      competitionLevels: ['p3', 'p4', 'p5', 'p6'],
      order: 3,
    },
    {
      id: 'c-jugend',
      minAge: 12,
      maxAge: 14,
      gender: 'mixed',
      competitionLevels: ['p5', 'p6', 'p7', 'p8'],
      order: 4,
    },
    {
      id: 'b-jugend',
      minAge: 14,
      maxAge: 16,
      gender: 'mixed',
      competitionLevels: ['p6', 'p7', 'p8', 'lk1', 'lk2'],
      order: 5,
    },
    {
      id: 'a-jugend',
      minAge: 16,
      maxAge: 18,
      gender: 'mixed',
      competitionLevels: ['p7', 'p8', 'lk1', 'lk2', 'lk3'],
      order: 6,
    },
    {
      id: 'aktive',
      minAge: 18,
      gender: 'mixed',
      competitionLevels: ['lk1', 'lk2', 'lk3', 'bundesliga'],
      order: 7,
    },
    {
      id: 'masters',
      minAge: 30,
      gender: 'mixed',
      competitionLevels: ['masters'],
      order: 8,
    },
  ],
  
  // ---------------------------------------------------------------------------
  // APPARATUS
  // Apparatus IDs map to translations: sports.gymnastics.apparatus.{id}
  // ---------------------------------------------------------------------------
  apparatus: [
    // Women's Artistic Gymnastics (WAG) + shared
    {
      id: 'floor',
      gender: 'both',
      order: 1,
      maxScore: 16.0,
      icon: '🤸',
      spotterRequired: false,
    },
    {
      id: 'vault',
      gender: 'both',
      order: 2,
      maxScore: 16.0,
      icon: '🏃',
      spotterRequired: true,
    },
    {
      id: 'beam',
      gender: 'female',
      order: 3,
      maxScore: 16.0,
      icon: '⚖️',
      spotterRequired: true,
    },
    {
      id: 'uneven-bars',
      gender: 'female',
      order: 4,
      maxScore: 16.0,
      icon: '🪜',
      spotterRequired: true,
    },
    // Men's Artistic Gymnastics (MAG)
    {
      id: 'high-bar',
      gender: 'male',
      order: 5,
      maxScore: 16.0,
      icon: '🔩',
      spotterRequired: true,
    },
    {
      id: 'parallel-bars',
      gender: 'male',
      order: 6,
      maxScore: 16.0,
      icon: '🪵',
      spotterRequired: true,
    },
    {
      id: 'rings',
      gender: 'male',
      order: 7,
      maxScore: 16.0,
      icon: '⭕',
      spotterRequired: true,
    },
    {
      id: 'pommel-horse',
      gender: 'male',
      order: 8,
      maxScore: 16.0,
      icon: '🐴',
      spotterRequired: true,
    },
  ],
  
  // ---------------------------------------------------------------------------
  // COMPETITION TYPES
  // Competition type IDs map to: sports.gymnastics.competitionTypes.{id}
  // ---------------------------------------------------------------------------
  competitionTypes: [
    {
      id: 'individual',
      isTeam: false,
      order: 1,
    },
    {
      id: 'team',
      isTeam: true,
      teamSize: { min: 4, max: 6 },
      order: 2,
    },
    {
      id: 'league',
      isTeam: true,
      teamSize: { min: 6, max: 8 },
      order: 3,
    },
    {
      id: 'club-championship',
      isTeam: false,
      order: 4,
    },
    {
      id: 'district-championship',
      isTeam: false,
      order: 5,
    },
    {
      id: 'state-championship',
      isTeam: false,
      order: 6,
    },
    {
      id: 'national-championship',
      isTeam: false,
      order: 7,
    },
    {
      id: 'friendly',
      isTeam: false,
      order: 8,
    },
  ],
  
  // ---------------------------------------------------------------------------
  // FEDERATION (DTB - Deutscher Turner-Bund)
  // ---------------------------------------------------------------------------
  federation: {
    id: 'dtb',
    country: 'DE',
    website: 'https://www.dtb.de',
    idRequired: true,
    idPattern: /^[0-9]{8}$/,
    idExample: '12345678',
  },
  
  // ---------------------------------------------------------------------------
  // TRAINING DEFAULTS
  // ---------------------------------------------------------------------------
  training: {
    sessionDuration: { min: 90, max: 180, default: 120 },
    warmupDuration: { min: 15, max: 30, default: 20 },
    cooldownDuration: { min: 10, max: 15, default: 10 },
    maxGroupSize: 15,
    trainerRatio: { athletes: 8, trainers: 1 },
    minCompetitiveAge: 6,
  },
  
  // ---------------------------------------------------------------------------
  // SAFETY
  // Equipment checklist IDs map to: sports.gymnastics.safety.checklist.{id}
  // Emergency procedure IDs map to: sports.gymnastics.safety.emergency.{id}
  // ---------------------------------------------------------------------------
  safety: {
    spotterRequiredApparatus: ['vault', 'beam', 'uneven-bars', 'high-bar', 'parallel-bars', 'rings', 'pommel-horse'],
    equipmentChecklist: [
      'mats-placed',
      'apparatus-stable',
      'fastenings-checked',
      'chalk-available',
      'first-aid-accessible',
    ],
    firstAidRequired: true,
    emergencyProcedures: [
      'stop-training',
      'provide-first-aid',
      'call-emergency',
      'notify-parents',
      'write-report',
    ],
  },
};

// =============================================================================
// COMPETITION LEVELS
// =============================================================================

export const competitionLevels: CompetitionLevel[] = [
  { id: 'p1', maxAge: 10, order: 1 },
  { id: 'p2', maxAge: 11, order: 2 },
  { id: 'p3', maxAge: 12, order: 3 },
  { id: 'p4', maxAge: 13, order: 4 },
  { id: 'p5', maxAge: 14, order: 5 },
  { id: 'p6', maxAge: 16, order: 6 },
  { id: 'p7', order: 7 },
  { id: 'p8', order: 8 },
  { id: 'lk1', order: 9 },
  { id: 'lk2', order: 10 },
  { id: 'lk3', order: 11 },
  { id: 'bundesliga', order: 12 },
  { id: 'masters', minAge: 30, order: 13 },
];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get appropriate category for an athlete's age
 */
export function getCategoryForAge(age: number): Category | undefined {
  return gymnasticsConfig.categories
    .sort((a, b) => a.order - b.order)
    .find(cat => {
      const minOk = cat.minAge === undefined || age >= cat.minAge;
      const maxOk = cat.maxAge === undefined || age <= cat.maxAge;
      return minOk && maxOk;
    });
}

/**
 * Get apparatus available for a specific gender
 */
export function getApparatusForGender(gender: 'male' | 'female'): Apparatus[] {
  return gymnasticsConfig.apparatus
    .filter(app => app.gender === 'both' || app.gender === gender)
    .sort((a, b) => a.order - b.order);
}

/**
 * Get all apparatus (both genders)
 */
export function getAllApparatus(): Apparatus[] {
  return gymnasticsConfig.apparatus.sort((a, b) => a.order - b.order);
}

/**
 * Validate federation ID format
 */
export function validateFederationId(id: string): boolean {
  return gymnasticsConfig.federation.idPattern.test(id);
}

/**
 * Get competition level by ID
 */
export function getCompetitionLevel(id: string): CompetitionLevel | undefined {
  return competitionLevels.find(level => level.id === id);
}

/**
 * Get available competition levels for a category
 */
export function getLevelsForCategory(categoryId: string): CompetitionLevel[] {
  const category = gymnasticsConfig.categories.find(c => c.id === categoryId);
  if (!category) return [];
  
  return category.competitionLevels
    .map(id => competitionLevels.find(l => l.id === id))
    .filter((l): l is CompetitionLevel => l !== undefined)
    .sort((a, b) => a.order - b.order);
}

/**
 * Check if apparatus requires spotter
 */
export function requiresSpotter(apparatusId: string): boolean {
  const apparatus = gymnasticsConfig.apparatus.find(a => a.id === apparatusId);
  return apparatus?.spotterRequired ?? true; // Default to true for safety
}

/**
 * Get apparatus by ID
 */
export function getApparatus(id: string): Apparatus | undefined {
  return gymnasticsConfig.apparatus.find(a => a.id === id);
}

/**
 * Get category by ID
 */
export function getCategory(id: string): Category | undefined {
  return gymnasticsConfig.categories.find(c => c.id === id);
}

// =============================================================================
// EXPORT
// =============================================================================

export default gymnasticsConfig;