// Pet Uncle - useConversation Hook
// Manages conversation state and AI interactions

import { useState, useCallback } from 'react';
import { Conversation, Message, ImageAttachment, AIResponseContent } from '../types';
import { analyzeWithAI } from '../services/ai';
import { storageService } from '../services/storage';
import { generateId } from '../utils';

interface UseConversationReturn {
  conversation: Conversation | null;
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (text: string, image?: ImageAttachment) => Promise<void>;
  startNewConversation: () => void;
  loadConversation: (id: string) => Promise<void>;
  clearError: () => void;
}

export function useConversation(): UseConversationReturn {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messages = conversation?.messages || [];

  const startNewConversation = useCallback((): void => {
    const newConversation: Conversation = {
      id: generateId(),
      title: 'New Conversation',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setConversation(newConversation);
    setError(null);
  }, []);

  const loadConversation = useCallback(async (id: string): Promise<void> => {
    try {
      const loaded = await storageService.getConversation(id);
      if (loaded) {
        setConversation(loaded);
      }
    } catch (err) {
      console.error('[useConversation] Load error:', err);
      setError('Failed to load conversation');
    }
  }, []);

  const sendMessage = useCallback(
    async (text: string, image?: ImageAttachment): Promise<void> => {
      if (!text.trim() && !image) return;

      // Ensure we have a conversation
      let currentConversation = conversation;
      if (!currentConversation) {
        currentConversation = {
          id: generateId(),
          title: text.substring(0, 50) || 'Photo Analysis',
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
      }

      // Create user message
      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: text,
        image,
        timestamp: Date.now(),
      };

      // Update conversation with user message
      const updatedMessages = [...currentConversation.messages, userMessage];
      const updatedConversation: Conversation = {
        ...currentConversation,
        messages: updatedMessages,
        title: currentConversation.title === 'New Conversation'
          ? (text.substring(0, 50) || 'Photo Analysis')
          : currentConversation.title,
        updatedAt: Date.now(),
      };

      setConversation(updatedConversation);
      setIsLoading(true);
      setError(null);

      try {
        // Build prompt for AI
        let prompt = text;
        if (image && !text) {
          prompt = 'Please analyze this image of my pet and let me know if you see any concerns.';
        } else if (image && text) {
          prompt = `I've attached a photo of my pet. ${text}`;
        }

        // Call AI service
        const response = await analyzeWithAI({
          prompt,
          imageBase64: image?.base64,
          conversationHistory: updatedMessages,
        });

        // Create assistant message
        const assistantMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: response.success
            ? response.content
            : createErrorResponse(response.error || 'Unknown error'),
          rawText: response.rawText,
          timestamp: Date.now(),
        };

        // Update conversation with AI response
        const finalConversation: Conversation = {
          ...updatedConversation,
          messages: [...updatedMessages, assistantMessage],
          updatedAt: Date.now(),
        };

        setConversation(finalConversation);

        // Save to storage
        await storageService.saveConversation(finalConversation);
      } catch (err) {
        console.error('[useConversation] Send error:', err);
        setError('Failed to get response. Please try again.');

        // Add error message to conversation
        const errorMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: createErrorResponse('Network error. Please check your connection.'),
          timestamp: Date.now(),
        };

        const errorConversation: Conversation = {
          ...updatedConversation,
          messages: [...updatedMessages, errorMessage],
          updatedAt: Date.now(),
        };

        setConversation(errorConversation);
      } finally {
        setIsLoading(false);
      }
    },
    [conversation]
  );

  const clearError = useCallback((): void => {
    setError(null);
  }, []);

  return {
    conversation,
    messages,
    isLoading,
    error,
    sendMessage,
    startNewConversation,
    loadConversation,
    clearError,
  };
}

function createErrorResponse(errorText: string): AIResponseContent {
  return {
    summary: `I'm sorry, I encountered an issue: ${errorText}`,
    questions: [],
    possibleCauses: [],
    whatToDoNow: [
      'Please try again in a moment',
      'If the issue persists, consult your veterinarian directly',
    ],
    redFlags: [],
    isEmergency: false,
  };
}

export default useConversation;
