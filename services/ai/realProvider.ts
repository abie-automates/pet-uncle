// Pet Uncle - Real AI Provider
// This provider connects to actual AI APIs when API keys are available

import {
  AIAnalysisRequest,
  AIAnalysisResponse,
  AIResponseContent,
  AIProvider,
} from '../../types';
import { SYSTEM_PROMPT } from '../../constants';
import Constants from 'expo-constants';

// Get API configuration from environment
const AI_API_KEY = Constants.expoConfig?.extra?.aiApiKey || process.env.AI_API_KEY || '';
const AI_API_URL =
  Constants.expoConfig?.extra?.aiApiUrl ||
  process.env.AI_API_URL ||
  'https://api.anthropic.com/v1/messages';

/**
 * Parse AI response text into structured format
 */
function parseAIResponse(responseText: string): AIResponseContent {
  // Default structure
  const content: AIResponseContent = {
    summary: '',
    questions: [],
    possibleCauses: [],
    whatToDoNow: [],
    redFlags: [],
    isEmergency: false,
  };

  // Try to extract sections from the response
  const sections = {
    summary: /(?:summary|overview)[:\s]*(.+?)(?=(?:questions|possible causes|what to do|red flags|$))/is,
    questions: /questions[:\s]*(.+?)(?=(?:possible causes|what to do|red flags|$))/is,
    possibleCauses: /possible causes[:\s]*(.+?)(?=(?:what to do|red flags|$))/is,
    whatToDoNow: /what to do(?:\s+now)?[:\s]*(.+?)(?=(?:red flags|$))/is,
    redFlags: /red flags[:\s]*(.+?)$/is,
  };

  // Extract summary
  const summaryMatch = responseText.match(sections.summary);
  if (summaryMatch) {
    content.summary = summaryMatch[1].trim();
  } else {
    // If no structured summary, use the first paragraph
    const firstParagraph = responseText.split('\n\n')[0];
    content.summary = firstParagraph?.trim() || responseText.substring(0, 200);
  }

  // Extract list items from sections
  const extractListItems = (text: string): string[] => {
    const lines = text.split('\n');
    return lines
      .map((line) => line.replace(/^[-*•\d.)\s]+/, '').trim())
      .filter((line) => line.length > 0);
  };

  const questionsMatch = responseText.match(sections.questions);
  if (questionsMatch) {
    content.questions = extractListItems(questionsMatch[1]);
  }

  const causesMatch = responseText.match(sections.possibleCauses);
  if (causesMatch) {
    content.possibleCauses = extractListItems(causesMatch[1]);
  }

  const actionsMatch = responseText.match(sections.whatToDoNow);
  if (actionsMatch) {
    content.whatToDoNow = extractListItems(actionsMatch[1]);
  }

  const redFlagsMatch = responseText.match(sections.redFlags);
  if (redFlagsMatch) {
    content.redFlags = extractListItems(redFlagsMatch[1]);
  }

  // Check for emergency indicators
  const emergencyKeywords = ['urgent', 'emergency', 'immediately', 'critical', '⚠️'];
  content.isEmergency = emergencyKeywords.some((keyword) =>
    responseText.toLowerCase().includes(keyword)
  );

  return content;
}

/**
 * Real AI Provider - connects to actual AI API
 */
export const realAIProvider: AIProvider = {
  async analyze(request: AIAnalysisRequest): Promise<AIAnalysisResponse> {
    if (!AI_API_KEY) {
      return {
        success: false,
        content: {
          summary: '',
          questions: [],
          possibleCauses: [],
          whatToDoNow: [],
          redFlags: [],
          isEmergency: false,
        },
        error: 'AI API key not configured',
      };
    }

    try {
      // Build the message content
      const messageContent: Array<{ type: string; text?: string; source?: unknown }> = [];

      // Add image if provided
      if (request.imageBase64) {
        messageContent.push({
          type: 'image',
          source: {
            type: 'base64',
            media_type: 'image/jpeg',
            data: request.imageBase64,
          },
        });
      }

      // Add the user's prompt
      messageContent.push({
        type: 'text',
        text: request.prompt,
      });

      // Make API request
      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': AI_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          messages: [
            {
              role: 'user',
              content: messageContent,
            },
          ],
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`API error: ${response.status} - ${errorData}`);
      }

      const data = await response.json();
      const responseText = data.content?.[0]?.text || '';

      const content = parseAIResponse(responseText);

      return {
        success: true,
        content,
        rawText: responseText,
      };
    } catch (error) {
      return {
        success: false,
        content: {
          summary: '',
          questions: [],
          possibleCauses: [],
          whatToDoNow: [],
          redFlags: [],
          isEmergency: false,
        },
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  },

  isAvailable(): boolean {
    return !!AI_API_KEY;
  },
};

export default realAIProvider;
