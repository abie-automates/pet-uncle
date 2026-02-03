// Pet Uncle - useHistory Hook
// Manages conversation history

import { useState, useCallback, useEffect } from 'react';
import { Conversation } from '../types';
import { storageService } from '../services/storage';

interface UseHistoryReturn {
  conversations: Conversation[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  deleteConversation: (id: string) => Promise<void>;
}

export function useHistory(): UseHistoryReturn {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const loaded = await storageService.getAllConversations();
      setConversations(loaded);
    } catch (err) {
      console.error('[useHistory] Load error:', err);
      setError('Failed to load conversation history');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteConversation = useCallback(async (id: string): Promise<void> => {
    try {
      await storageService.deleteConversation(id);
      setConversations((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error('[useHistory] Delete error:', err);
      setError('Failed to delete conversation');
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    conversations,
    isLoading,
    error,
    refresh,
    deleteConversation,
  };
}

export default useHistory;
