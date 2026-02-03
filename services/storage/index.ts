// Pet Uncle - Storage Service
// Local storage using AsyncStorage with backend-ready interface

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Conversation, Pet, StorageService } from '../../types';
import { STORAGE_KEYS } from '../../constants';
import { safeJsonParse } from '../../utils';

/**
 * Local Storage Service Implementation
 * Uses AsyncStorage for persistence with a clean interface
 * that can be swapped for a backend implementation later
 */
class LocalStorageService implements StorageService {
  /**
   * Save a conversation to storage
   */
  async saveConversation(conversation: Conversation): Promise<void> {
    try {
      const conversations = await this.getAllConversations();
      const existingIndex = conversations.findIndex((c) => c.id === conversation.id);

      if (existingIndex >= 0) {
        conversations[existingIndex] = conversation;
      } else {
        conversations.unshift(conversation); // Add to beginning (newest first)
      }

      await AsyncStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
    } catch (error) {
      console.error('[Storage] Error saving conversation:', error);
      throw error;
    }
  }

  /**
   * Get a specific conversation by ID
   */
  async getConversation(id: string): Promise<Conversation | null> {
    try {
      const conversations = await this.getAllConversations();
      return conversations.find((c) => c.id === id) || null;
    } catch (error) {
      console.error('[Storage] Error getting conversation:', error);
      return null;
    }
  }

  /**
   * Get all conversations, sorted by most recent
   */
  async getAllConversations(): Promise<Conversation[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
      if (!data) return [];

      const conversations = safeJsonParse<Conversation[]>(data, []);
      // Sort by updatedAt, most recent first
      return conversations.sort((a, b) => b.updatedAt - a.updatedAt);
    } catch (error) {
      console.error('[Storage] Error getting all conversations:', error);
      return [];
    }
  }

  /**
   * Delete a conversation
   */
  async deleteConversation(id: string): Promise<void> {
    try {
      const conversations = await this.getAllConversations();
      const filtered = conversations.filter((c) => c.id !== id);
      await AsyncStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(filtered));
    } catch (error) {
      console.error('[Storage] Error deleting conversation:', error);
      throw error;
    }
  }

  /**
   * Save a pet profile
   */
  async savePet(pet: Pet): Promise<void> {
    try {
      const pets = await this.getPets();
      const existingIndex = pets.findIndex((p) => p.id === pet.id);

      if (existingIndex >= 0) {
        pets[existingIndex] = pet;
      } else {
        pets.push(pet);
      }

      await AsyncStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(pets));
    } catch (error) {
      console.error('[Storage] Error saving pet:', error);
      throw error;
    }
  }

  /**
   * Get all pet profiles
   */
  async getPets(): Promise<Pet[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PETS);
      if (!data) return [];
      return safeJsonParse<Pet[]>(data, []);
    } catch (error) {
      console.error('[Storage] Error getting pets:', error);
      return [];
    }
  }

  /**
   * Delete a pet profile
   */
  async deletePet(id: string): Promise<void> {
    try {
      const pets = await this.getPets();
      const filtered = pets.filter((p) => p.id !== id);
      await AsyncStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(filtered));
    } catch (error) {
      console.error('[Storage] Error deleting pet:', error);
      throw error;
    }
  }

  /**
   * Clear all stored data (for testing/reset)
   */
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.CONVERSATIONS,
        STORAGE_KEYS.PETS,
        STORAGE_KEYS.USER_PREFERENCES,
      ]);
    } catch (error) {
      console.error('[Storage] Error clearing storage:', error);
      throw error;
    }
  }

  /**
   * Get storage statistics
   */
  async getStats(): Promise<{ conversationCount: number; petCount: number }> {
    const conversations = await this.getAllConversations();
    const pets = await this.getPets();
    return {
      conversationCount: conversations.length,
      petCount: pets.length,
    };
  }
}

// Export singleton instance
export const storageService = new LocalStorageService();

// Export class for testing
export { LocalStorageService };

export default storageService;
