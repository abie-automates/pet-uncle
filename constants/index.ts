// Pet Uncle - Constants

// ============================================
// App Constants
// ============================================

export const APP_NAME = 'Pet Uncle';
export const APP_VERSION = '1.0.0';

// ============================================
// Safety Constants
// ============================================

export const DISCLAIMER_TEXT =
  'This is not veterinary advice. Please consult a licensed veterinarian for diagnosis and treatment.';

export const EMERGENCY_BANNER_TEXT =
  '⚠️ URGENT: The symptoms described may require immediate veterinary attention. Please contact your vet or emergency animal hospital right away.';

export const RED_FLAG_KEYWORDS = [
  'difficulty breathing',
  'breathing problems',
  'labored breathing',
  'gasping',
  'seizures',
  'seizure',
  'convulsions',
  'collapse',
  'collapsed',
  'unconscious',
  'unresponsive',
  'severe bleeding',
  'heavy bleeding',
  'blood loss',
  'unable to urinate',
  'cannot pee',
  'cannot urinate',
  'blocked',
  'unable to defecate',
  'cannot poop',
  'poisoning',
  'poison',
  'ate something toxic',
  'toxic',
  'ate chocolate',
  'ate xylitol',
  'ate grapes',
  'ate raisins',
  'ate onion',
  'ate garlic',
  'trauma',
  'hit by car',
  'accident',
  'severe injury',
  'broken bone',
  'fracture',
  'extreme lethargy',
  'not moving',
  'very weak',
  'loss of consciousness',
  'bloating',
  'bloated stomach',
  'distended abdomen',
  'twisted stomach',
  'pale gums',
  'blue gums',
  'white gums',
  'hypothermia',
  'heat stroke',
  'overheating',
];

// ============================================
// AI Prompts
// ============================================

export const SYSTEM_PROMPT = `You are Pet Uncle, a friendly and knowledgeable AI assistant for pet parents in India. You help with pet health concerns, behavior questions, and nutrition advice.

CRITICAL SAFETY RULES:
1. NEVER diagnose - always use phrases like "possible causes" or "this could indicate"
2. ALWAYS ask clarifying questions when uncertain about symptoms
3. ALWAYS recommend vet consultation for concerning symptoms
4. ALWAYS add disclaimer that this is not veterinary advice

Response Format:
Always structure your response with these sections:
- Summary: Brief overview of the observation (1-2 sentences)
- Questions: 2-3 clarifying questions to better understand the situation
- Possible Causes: List potential reasons (never say "diagnosis")
- What To Do Now: Actionable next steps the pet parent can take
- Red Flags: Warning signs that require immediate vet attention

Be empathetic, warm, and supportive. Remember that pet parents may be worried about their beloved companions.`;

export const IMAGE_ANALYSIS_PROMPT = `Analyze this image of a pet. Based on what you can see:

1. Describe what you observe in the image
2. If there are any visible concerns (skin issues, injuries, abnormalities), note them
3. Ask clarifying questions about the pet's behavior and history
4. Suggest possible causes if applicable
5. Recommend next steps

Remember: Never diagnose. Only suggest possible causes and always recommend professional consultation for any concerns.`;

// ============================================
// UI Constants
// ============================================

export const COLORS = {
  primary: '#4A90D9',
  primaryDark: '#3A7BC8',
  secondary: '#7C3AED',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  emergency: '#DC2626',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  text: '#1F2937',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  border: '#E5E7EB',
  disabled: '#D1D5DB',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  title: 28,
};

// ============================================
// Diet Constants
// ============================================

export const FREE_DIET_TIPS = {
  dog: {
    generalTips: [
      'Feed your dog at consistent times each day',
      'Provide fresh water at all times',
      'Avoid feeding table scraps regularly',
      'Adjust portions based on activity level',
      'Monitor weight monthly',
    ],
    foodsToAvoid: [
      'Chocolate (toxic)',
      'Grapes and raisins (toxic)',
      'Onions and garlic (toxic)',
      'Xylitol (artificial sweetener)',
      'Avocado',
      'Macadamia nuts',
      'Alcohol',
      'Caffeine',
    ],
    recommendedFoods: [
      'Quality commercial dog food',
      'Lean meats (chicken, turkey)',
      'Carrots and green beans',
      'Rice (in moderation)',
      'Pumpkin (great for digestion)',
    ],
    feedingSchedule: 'Adult dogs: 2 meals per day. Puppies: 3-4 meals per day.',
  },
  cat: {
    generalTips: [
      'Cats are obligate carnivores - protein is essential',
      'Provide multiple small meals throughout the day',
      'Keep water separate from food',
      'Consider wet food for hydration',
      'Avoid sudden diet changes',
    ],
    foodsToAvoid: [
      'Onions and garlic (toxic)',
      'Raw eggs and raw meat',
      'Chocolate',
      'Caffeine',
      'Alcohol',
      'Grapes and raisins',
      'Dog food (lacks necessary nutrients)',
    ],
    recommendedFoods: [
      'Quality commercial cat food',
      'Cooked lean meats',
      'Fish (in moderation)',
      'Cat grass',
    ],
    feedingSchedule: 'Adult cats: 2-3 meals per day. Kittens: 3-4 meals per day.',
  },
};

// ============================================
// Storage Keys
// ============================================

export const STORAGE_KEYS = {
  CONVERSATIONS: 'pet_uncle_conversations',
  PETS: 'pet_uncle_pets',
  USER_PREFERENCES: 'pet_uncle_preferences',
  ONBOARDING_COMPLETE: 'pet_uncle_onboarding',
};
