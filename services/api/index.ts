// Pet Uncle - API Service
// Backend API client interface (ready to connect to actual backend)

import {
  APIResponse,
  AnalyzeEndpointRequest,
  AnalyzeEndpointResponse,
  Conversation,
} from '../../types';
import Constants from 'expo-constants';

// API Configuration
const API_BASE_URL =
  Constants.expoConfig?.extra?.apiBaseUrl || process.env.API_BASE_URL || '';

/**
 * Check if backend API is configured
 */
export function isBackendConfigured(): boolean {
  return !!API_BASE_URL;
}

/**
 * Generic API request handler
 */
async function apiRequest<T>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  body?: unknown
): Promise<APIResponse<T>> {
  if (!API_BASE_URL) {
    return {
      success: false,
      error: 'Backend API not configured. Using local storage and mock AI.',
    };
  }

  try {
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (body && method !== 'GET') {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || `HTTP error ${response.status}`,
      };
    }

    return {
      success: true,
      data: data as T,
    };
  } catch (error) {
    console.error('[API] Request error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}

/**
 * Analyze pet health concern via backend API
 */
export async function analyzeViaBackend(
  request: AnalyzeEndpointRequest
): Promise<APIResponse<AnalyzeEndpointResponse>> {
  return apiRequest<AnalyzeEndpointResponse>('/api/analyze', 'POST', request);
}

/**
 * Sync conversation to backend
 */
export async function syncConversation(
  conversation: Conversation
): Promise<APIResponse<{ id: string }>> {
  return apiRequest<{ id: string }>('/api/conversations', 'POST', conversation);
}

/**
 * Get conversations from backend
 */
export async function getConversationsFromBackend(): Promise<APIResponse<Conversation[]>> {
  return apiRequest<Conversation[]>('/api/conversations');
}

/**
 * Health check endpoint
 */
export async function healthCheck(): Promise<APIResponse<{ status: string }>> {
  return apiRequest<{ status: string }>('/api/health');
}

// Export all API functions
export const api = {
  isConfigured: isBackendConfigured,
  analyze: analyzeViaBackend,
  syncConversation,
  getConversations: getConversationsFromBackend,
  healthCheck,
};

export default api;
