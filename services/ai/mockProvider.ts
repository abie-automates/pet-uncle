// Pet Uncle - Mock AI Provider
// This provider simulates AI responses when no API key is available

import { AIAnalysisRequest, AIAnalysisResponse, AIResponseContent, AIProvider } from '../../types';
import { delay } from '../../utils';

// Mock responses for different scenarios
const MOCK_RESPONSES: Record<string, AIResponseContent> = {
  default: {
    summary:
      "Thank you for reaching out! I can see you're concerned about your pet. Let me help you understand what might be going on.",
    questions: [
      'How long have you noticed this behavior or symptom?',
      "Has your pet's eating or drinking habits changed recently?",
      'Is your pet up-to-date on vaccinations?',
    ],
    possibleCauses: [
      'This could be a normal variation in behavior',
      'Mild stress or environmental changes',
      'Seasonal adjustments',
    ],
    whatToDoNow: [
      'Monitor your pet closely for the next 24-48 hours',
      'Ensure they have access to fresh water and comfortable rest',
      'Note any changes in behavior, appetite, or energy levels',
      'If symptoms persist or worsen, consult your veterinarian',
    ],
    redFlags: [
      'Difficulty breathing or excessive panting',
      'Refusal to eat or drink for more than 24 hours',
      'Lethargy or unresponsiveness',
      'Vomiting or diarrhea that persists',
    ],
    isEmergency: false,
  },
  skin: {
    summary:
      "I can see there's a skin concern you'd like me to look at. Skin issues in pets can have various causes, and it's important to observe the area carefully.",
    questions: [
      'When did you first notice this skin issue?',
      'Is your pet scratching, licking, or biting at this area?',
      'Has your pet been exposed to any new environments, foods, or products recently?',
    ],
    possibleCauses: [
      'Allergic reaction (environmental or food-related)',
      'Insect bite or sting',
      'Minor skin irritation or dryness',
      'Fungal or bacterial skin condition',
    ],
    whatToDoNow: [
      'Keep the area clean and dry',
      'Prevent your pet from scratching or licking the area (consider an e-collar if needed)',
      'Avoid applying any human medications without vet guidance',
      'Take photos to track any changes over time',
    ],
    redFlags: [
      'Rapid spreading of the affected area',
      'Open sores, bleeding, or pus',
      'Severe swelling or hives',
      'Signs of pain when the area is touched',
    ],
    isEmergency: false,
  },
  eating: {
    summary:
      "Changes in eating habits can be concerning for pet parents. Let's understand what might be affecting your pet's appetite.",
    questions: [
      'How long has your pet been eating less than usual?',
      'Have you changed their food brand or diet recently?',
      'Is your pet showing interest in food but not eating, or ignoring food completely?',
    ],
    possibleCauses: [
      'Digestive upset or mild stomach discomfort',
      'Food preference or boredom with current diet',
      'Dental issues making eating uncomfortable',
      'Stress or environmental changes',
    ],
    whatToDoNow: [
      'Try offering smaller, more frequent meals',
      'Ensure food is at room temperature (not too cold)',
      'Check for any signs of dental issues (bad breath, drooling)',
      'Maintain a calm, quiet eating environment',
    ],
    redFlags: [
      'Complete refusal to eat for more than 24 hours',
      'Vomiting after attempting to eat',
      'Significant weight loss',
      'Lethargy combined with appetite loss',
    ],
    isEmergency: false,
  },
  emergency: {
    summary:
      '⚠️ URGENT: Based on what you described, this situation may require immediate veterinary attention. Please do not delay seeking professional help.',
    questions: [
      'How long has this been happening?',
      'Is your pet conscious and responsive?',
      'Can you safely transport your pet to a vet clinic?',
    ],
    possibleCauses: [
      'This appears to be a serious medical situation that requires professional evaluation',
      'Multiple factors could be involved - a vet can properly assess',
    ],
    whatToDoNow: [
      'Contact your veterinarian or emergency animal hospital immediately',
      'Keep your pet calm and comfortable while preparing to transport',
      'Do not give any medications without vet guidance',
      'If possible, have someone call ahead while you transport your pet',
    ],
    redFlags: [
      'All current symptoms should be taken seriously',
      'Do not wait to see if symptoms improve on their own',
      'Time is critical in emergency situations',
    ],
    isEmergency: true,
  },
  image: {
    summary:
      "Thank you for sharing this image of your pet. I can see what you're showing me and will do my best to provide helpful guidance.",
    questions: [
      'What specific concerns do you have about what you see in this image?',
      'When did you first notice this?',
      "Has your pet's behavior changed since you noticed this?",
    ],
    possibleCauses: [
      'Based on the image alone, several possibilities could be considered',
      'Visual examination has limitations - in-person vet evaluation provides more complete assessment',
    ],
    whatToDoNow: [
      'Continue to monitor the area and take comparison photos',
      'Note any changes in size, color, or appearance',
      'Observe if your pet seems bothered by it',
      'Schedule a vet visit for professional assessment if concerned',
    ],
    redFlags: [
      'Rapid changes in appearance',
      'Signs of pain or discomfort',
      'Bleeding, discharge, or unusual odor',
      'Behavioral changes indicating distress',
    ],
    isEmergency: false,
  },
};

/**
 * Determine which mock response to use based on the prompt
 */
function selectResponse(prompt: string, hasImage: boolean): AIResponseContent {
  const lowerPrompt = prompt.toLowerCase();

  // Check for emergency keywords
  const emergencyKeywords = [
    'not breathing',
    'seizure',
    'collapse',
    'poison',
    'blood',
    'unconscious',
    'choking',
  ];
  if (emergencyKeywords.some((keyword) => lowerPrompt.includes(keyword))) {
    return MOCK_RESPONSES.emergency;
  }

  // Check for skin-related keywords
  if (
    lowerPrompt.includes('skin') ||
    lowerPrompt.includes('rash') ||
    lowerPrompt.includes('bump') ||
    lowerPrompt.includes('scratch') ||
    lowerPrompt.includes('itch')
  ) {
    return MOCK_RESPONSES.skin;
  }

  // Check for eating-related keywords
  if (
    lowerPrompt.includes('eat') ||
    lowerPrompt.includes('food') ||
    lowerPrompt.includes('appetite') ||
    lowerPrompt.includes('hungry')
  ) {
    return MOCK_RESPONSES.eating;
  }

  // If there's an image, use the image response
  if (hasImage) {
    return MOCK_RESPONSES.image;
  }

  return MOCK_RESPONSES.default;
}

/**
 * Mock AI Provider - simulates AI responses for development/demo purposes
 */
export const mockAIProvider: AIProvider = {
  async analyze(request: AIAnalysisRequest): Promise<AIAnalysisResponse> {
    // Simulate network delay (1-2 seconds)
    await delay(1000 + Math.random() * 1000);

    const hasImage = !!request.imageBase64;
    const content = selectResponse(request.prompt, hasImage);

    return {
      success: true,
      content,
      rawText: JSON.stringify(content, null, 2),
    };
  },

  isAvailable(): boolean {
    return true; // Mock provider is always available
  },
};

export default mockAIProvider;
