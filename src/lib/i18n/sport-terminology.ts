/**
 * Sport Terminology System
 * 
 * This module provides type-safe access to sport-specific terminology
 * with full internationalization support. Currently supports gymnastics.
 */

import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/config';

// ============================================================================
// Type Definitions
// ============================================================================

export type SportType = 'gymnastics';

export type GymnasticsApparatus = 
  | 'floor'
  | 'vault'
  | 'unevenBars'
  | 'balanceBeam'
  | 'highBar'
  | 'parallelBars'
  | 'pommelHorse'
  | 'rings'
  | 'horizontalBar';

export type GymnasticsCategory =
  | 'wk1'
  | 'wk2'
  | 'wk3'
  | 'wk4'
  | 'wk5'
  | 'wk6'
  | 'lk1'
  | 'lk2'
  | 'lk3'
  | 'lk4'
  | 'open';

export type GymnasticsDiscipline =
  | 'mag'  // Men's Artistic Gymnastics
  | 'wag'; // Women's Artistic Gymnastics

export type SkillLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'elite';

export type TrainingStatus =
  | 'learning'
  | 'practicing'
  | 'consistent'
  | 'competition-ready';

export type InjuryStatus =
  | 'none'
  | 'minor'
  | 'recovering'
  | 'restricted';

// ============================================================================
// Terminology Data
// ============================================================================

export const gymnasticsTerminology = {
  de: {
    sport: 'Gerätturnen',
    apparatus: {
      floor: 'Boden',
      vault: 'Sprung',
      unevenBars: 'Stufenbarren',
      balanceBeam: 'Schwebebalken',
      highBar: 'Reck',
      parallelBars: 'Barren',
      pommelHorse: 'Pauschenpferd',
      rings: 'Ringe',
      horizontalBar: 'Reck',
    },
    categories: {
      wk1: 'WK 1 (Leistungsklasse)',
      wk2: 'WK 2',
      wk3: 'WK 3',
      wk4: 'WK 4',
      wk5: 'WK 5',
      wk6: 'WK 6',
      lk1: 'LK 1',
      lk2: 'LK 2',
      lk3: 'LK 3',
      lk4: 'LK 4',
      open: 'Offene Klasse',
    },
    disciplines: {
      mag: 'Kunstturnen Männer',
      wag: 'Kunstturnen Frauen',
    },
    skillLevels: {
      beginner: 'Anfänger',
      intermediate: 'Fortgeschritten',
      advanced: 'Leistungsturner',
      elite: 'Kaderturner',
    },
    trainingStatus: {
      learning: 'In Erlernung',
      practicing: 'In Übung',
      consistent: 'Sicher',
      'competition-ready': 'Wettkampfbereit',
    },
    injuryStatus: {
      none: 'Keine Einschränkung',
      minor: 'Leichte Einschränkung',
      recovering: 'In Genesung',
      restricted: 'Eingeschränkt',
    },
    elements: {
      salto: 'Salto',
      handstand: 'Handstand',
      cartwheel: 'Rad',
      roundoff: 'Rondat',
      backFlip: 'Flick-Flack',
      frontFlip: 'Vorwärtssalto',
      pirouette: 'Pirouette',
      dismount: 'Abgang',
      mount: 'Aufgang',
    },
    common: {
      warmUp: 'Aufwärmen',
      coolDown: 'Abwärmen',
      conditioning: 'Krafttraining',
      flexibility: 'Beweglichkeit',
      routine: 'Übung',
      competition: 'Wettkampf',
      training: 'Training',
      coach: 'Trainer:in',
      athlete: 'Turner:in',
      judge: 'Kampfrichter:in',
      score: 'Wertung',
      deduction: 'Abzug',
      difficulty: 'Schwierigkeit',
      execution: 'Ausführung',
    },
  },
  en: {
    sport: 'Artistic Gymnastics',
    apparatus: {
      floor: 'Floor Exercise',
      vault: 'Vault',
      unevenBars: 'Uneven Bars',
      balanceBeam: 'Balance Beam',
      highBar: 'High Bar',
      parallelBars: 'Parallel Bars',
      pommelHorse: 'Pommel Horse',
      rings: 'Still Rings',
      horizontalBar: 'Horizontal Bar',
    },
    categories: {
      wk1: 'WK 1 (Performance Class)',
      wk2: 'WK 2',
      wk3: 'WK 3',
      wk4: 'WK 4',
      wk5: 'WK 5',
      wk6: 'WK 6',
      lk1: 'LK 1',
      lk2: 'LK 2',
      lk3: 'LK 3',
      lk4: 'LK 4',
      open: 'Open Class',
    },
    disciplines: {
      mag: "Men's Artistic Gymnastics",
      wag: "Women's Artistic Gymnastics",
    },
    skillLevels: {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      elite: 'Elite',
    },
    trainingStatus: {
      learning: 'Learning',
      practicing: 'Practicing',
      consistent: 'Consistent',
      'competition-ready': 'Competition Ready',
    },
    injuryStatus: {
      none: 'No Restrictions',
      minor: 'Minor Restrictions',
      recovering: 'Recovering',
      restricted: 'Restricted',
    },
    elements: {
      salto: 'Salto',
      handstand: 'Handstand',
      cartwheel: 'Cartwheel',
      roundoff: 'Roundoff',
      backFlip: 'Back Handspring',
      frontFlip: 'Front Flip',
      pirouette: 'Pirouette',
      dismount: 'Dismount',
      mount: 'Mount',
    },
    common: {
      warmUp: 'Warm Up',
      coolDown: 'Cool Down',
      conditioning: 'Conditioning',
      flexibility: 'Flexibility',
      routine: 'Routine',
      competition: 'Competition',
      training: 'Training',
      coach: 'Coach',
      athlete: 'Athlete',
      judge: 'Judge',
      score: 'Score',
      deduction: 'Deduction',
      difficulty: 'Difficulty',
      execution: 'Execution',
    },
  },
} as const;

export type GymnasticsTerminology = typeof gymnasticsTerminology;

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Get terminology for a specific locale
 */
export function getTerminology(locale: Locale) {
  return gymnasticsTerminology[locale];
}

/**
 * Get apparatus name by key
 */
export function getApparatusName(
  apparatus: GymnasticsApparatus,
  locale: Locale
): string {
  return gymnasticsTerminology[locale].apparatus[apparatus];
}

/**
 * Get category name by key
 */
export function getCategoryName(
  category: GymnasticsCategory,
  locale: Locale
): string {
  return gymnasticsTerminology[locale].categories[category];
}

/**
 * Get all apparatus options for select inputs
 */
export function getApparatusOptions(locale: Locale) {
  const terms = gymnasticsTerminology[locale].apparatus;
  return Object.entries(terms).map(([key, value]) => ({
    value: key as GymnasticsApparatus,
    label: value,
  }));
}

/**
 * Get all category options for select inputs
 */
export function getCategoryOptions(locale: Locale) {
  const terms = gymnasticsTerminology[locale].categories;
  return Object.entries(terms).map(([key, value]) => ({
    value: key as GymnasticsCategory,
    label: value,
  }));
}

/**
 * Get skill level options for select inputs
 */
export function getSkillLevelOptions(locale: Locale) {
  const terms = gymnasticsTerminology[locale].skillLevels;
  return Object.entries(terms).map(([key, value]) => ({
    value: key as SkillLevel,
    label: value,
  }));
}

/**
 * Get training status options for select inputs
 */
export function getTrainingStatusOptions(locale: Locale) {
  const terms = gymnasticsTerminology[locale].trainingStatus;
  return Object.entries(terms).map(([key, value]) => ({
    value: key as TrainingStatus,
    label: value,
  }));
}

// ============================================================================
// React Hook
// ============================================================================

/**
 * Hook for accessing sport terminology in components
 */
export function useSportTerminology(sport: SportType = 'gymnastics') {
  const t = useTranslations();

  // For now, we only support gymnastics
  if (sport !== 'gymnastics') {
    throw new Error(`Sport "${sport}" is not yet supported`);
  }

  return {
    // Get the full terminology object for the current locale
    // Note: This requires the locale from context, so we provide utility methods
    
    /**
     * Get apparatus name
     */
    apparatus: (key: GymnasticsApparatus, locale: Locale) => 
      getApparatusName(key, locale),

    /**
     * Get category name
     */
    category: (key: GymnasticsCategory, locale: Locale) => 
      getCategoryName(key, locale),

    /**
     * Get all apparatus options
     */
    apparatusOptions: (locale: Locale) => getApparatusOptions(locale),

    /**
     * Get all category options
     */
    categoryOptions: (locale: Locale) => getCategoryOptions(locale),

    /**
     * Get all skill level options
     */
    skillLevelOptions: (locale: Locale) => getSkillLevelOptions(locale),

    /**
     * Get training status options
     */
    trainingStatusOptions: (locale: Locale) => getTrainingStatusOptions(locale),

    /**
     * Translation function from next-intl
     */
    t,
  };
}

// ============================================================================
// Locale-aware Hook
// ============================================================================

/**
 * Hook for accessing sport terminology with automatic locale detection
 */
export function useGymnasticsTerminology() {
  // This hook should be used in client components where useLocale is available
  return {
    getApparatusName,
    getCategoryName,
    getApparatusOptions,
    getCategoryOptions,
    getSkillLevelOptions,
    getTrainingStatusOptions,
    terminology: gymnasticsTerminology,
  };
}
