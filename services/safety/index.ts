// Pet Uncle - Safety Service
// Handles red-flag detection and safety checks for all AI interactions

import { RedFlagResult } from '../../types';
import { RED_FLAG_KEYWORDS, DISCLAIMER_TEXT, EMERGENCY_BANNER_TEXT } from '../../constants';
import { containsKeywords } from '../../utils';

/**
 * Severity levels for detected symptoms
 */
type SeverityLevel = 'low' | 'medium' | 'high' | 'critical';

/**
 * Keywords grouped by severity
 */
const SEVERITY_KEYWORDS: Record<SeverityLevel, string[]> = {
  critical: [
    'not breathing',
    'stopped breathing',
    'seizure',
    'seizures',
    'convulsions',
    'unconscious',
    'unresponsive',
    'poison',
    'poisoning',
    'ate something toxic',
    'choking',
    'collapse',
    'collapsed',
    'hit by car',
    'severe trauma',
  ],
  high: [
    'difficulty breathing',
    'labored breathing',
    'gasping',
    'severe bleeding',
    'heavy bleeding',
    'unable to urinate',
    'cannot pee',
    'blocked',
    'bloating',
    'bloated stomach',
    'distended abdomen',
    'twisted stomach',
    'pale gums',
    'blue gums',
    'white gums',
    'extreme lethargy',
    'heat stroke',
    'hypothermia',
  ],
  medium: [
    'blood in stool',
    'blood in urine',
    'vomiting blood',
    'not eating',
    'won\'t eat',
    'refuses to eat',
    'very weak',
    'limping badly',
    'severe pain',
    'crying in pain',
    'swollen abdomen',
    'high fever',
  ],
  low: [
    'mild vomiting',
    'slight limp',
    'scratching',
    'itching',
    'minor wound',
    'small cut',
    'eating less',
    'sleeping more',
  ],
};

/**
 * Detect red flags in user input
 */
export function detectRedFlags(text: string): RedFlagResult {
  const detectedFlags: string[] = [];
  let highestSeverity: SeverityLevel = 'low';

  // Check each severity level
  const severityLevels: SeverityLevel[] = ['critical', 'high', 'medium', 'low'];

  for (const level of severityLevels) {
    const matchedKeywords = containsKeywords(text, SEVERITY_KEYWORDS[level]);
    if (matchedKeywords.length > 0) {
      detectedFlags.push(...matchedKeywords);
      if (severityLevels.indexOf(level) < severityLevels.indexOf(highestSeverity)) {
        highestSeverity = level;
      }
    }
  }

  // Also check against the general red flag keywords
  const generalMatches = containsKeywords(text, RED_FLAG_KEYWORDS);
  for (const match of generalMatches) {
    if (!detectedFlags.includes(match)) {
      detectedFlags.push(match);
    }
  }

  // Determine if this is an emergency (critical or high severity)
  const isEmergency = highestSeverity === 'critical' || highestSeverity === 'high';

  return {
    isEmergency,
    detectedFlags,
    severity: highestSeverity,
  };
}

/**
 * Get the standard disclaimer text
 */
export function getDisclaimer(): string {
  return DISCLAIMER_TEXT;
}

/**
 * Get the emergency banner text
 */
export function getEmergencyBanner(): string {
  return EMERGENCY_BANNER_TEXT;
}

/**
 * Check if content should show emergency warning
 */
export function shouldShowEmergencyWarning(text: string): boolean {
  const result = detectRedFlags(text);
  return result.isEmergency;
}

/**
 * Get severity color for UI display
 */
export function getSeverityColor(severity: SeverityLevel): string {
  switch (severity) {
    case 'critical':
      return '#DC2626'; // Red
    case 'high':
      return '#EA580C'; // Orange
    case 'medium':
      return '#F59E0B'; // Amber
    case 'low':
    default:
      return '#10B981'; // Green
  }
}

/**
 * Validate that AI response includes proper safety elements
 */
export function validateSafeResponse(response: {
  summary: string;
  possibleCauses: string[];
  redFlags: string[];
}): { isValid: boolean; issues: string[] } {
  const issues: string[] = [];

  // Check for diagnostic language (should never appear)
  const diagnosticTerms = ['diagnosis', 'diagnosed', 'you have', 'your pet has', 'definitely'];
  const summaryLower = response.summary.toLowerCase();

  for (const term of diagnosticTerms) {
    if (summaryLower.includes(term)) {
      issues.push(`Response contains diagnostic language: "${term}"`);
    }
  }

  // Check that possible causes use appropriate hedging language
  const hedgingTerms = ['could', 'might', 'possible', 'may', 'potentially'];
  const hasHedging = response.possibleCauses.some((cause) =>
    hedgingTerms.some((term) => cause.toLowerCase().includes(term))
  );

  if (response.possibleCauses.length > 0 && !hasHedging) {
    issues.push('Possible causes should use hedging language');
  }

  return {
    isValid: issues.length === 0,
    issues,
  };
}

export default {
  detectRedFlags,
  getDisclaimer,
  getEmergencyBanner,
  shouldShowEmergencyWarning,
  getSeverityColor,
  validateSafeResponse,
};
