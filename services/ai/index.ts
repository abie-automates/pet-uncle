// Pet Uncle - AI Service
// Main AI service that manages providers and handles analysis requests

import { AIAnalysisRequest, AIAnalysisResponse, AIProvider } from '../../types';
import { mockAIProvider } from './mockProvider';
import { realAIProvider } from './realProvider';
import { detectRedFlags } from '../safety';

// Select the appropriate provider
function getProvider(): AIProvider {
  if (realAIProvider.isAvailable()) {
    console.log('[AI Service] Using real AI provider');
    return realAIProvider;
  }
  console.log('[AI Service] Using mock AI provider (no API key configured)');
  return mockAIProvider;
}

/**
 * Analyze pet health concern using AI
 */
export async function analyzeWithAI(request: AIAnalysisRequest): Promise<AIAnalysisResponse> {
  const provider = getProvider();

  try {
    const response = await provider.analyze(request);

    if (response.success) {
      // Run safety layer on top of AI response
      const redFlagResult = detectRedFlags(request.prompt);

      // If our safety layer detects emergency but AI didn't, override
      if (redFlagResult.isEmergency && !response.content.isEmergency) {
        response.content.isEmergency = true;
        response.content.redFlags = [
          ...new Set([...response.content.redFlags, ...redFlagResult.detectedFlags]),
        ];
      }
    }

    return response;
  } catch (error) {
    console.error('[AI Service] Analysis error:', error);
    return {
      success: false,
      content: {
        summary: 'Sorry, I encountered an error while analyzing your request.',
        questions: [],
        possibleCauses: [],
        whatToDoNow: ['Please try again or consult your veterinarian directly.'],
        redFlags: [],
        isEmergency: false,
      },
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Check if AI service is available
 */
export function isAIAvailable(): boolean {
  return getProvider().isAvailable();
}

/**
 * Get the current provider type
 */
export function getProviderType(): 'real' | 'mock' {
  return realAIProvider.isAvailable() ? 'real' : 'mock';
}

export { mockAIProvider, realAIProvider };
