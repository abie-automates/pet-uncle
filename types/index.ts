// Pet Uncle - Type Definitions

// ============================================
// Pet Types
// ============================================

export type PetType = 'dog' | 'cat' | 'bird' | 'other';

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  breed?: string;
  age?: number;
  weight?: number;
  createdAt: number;
}

// ============================================
// Message & Conversation Types
// ============================================

export type MessageRole = 'user' | 'assistant';

export interface ImageAttachment {
  uri: string;
  width: number;
  height: number;
  base64?: string;
}

export interface UserMessage {
  id: string;
  role: 'user';
  content: string;
  image?: ImageAttachment;
  timestamp: number;
}

export interface AIResponseContent {
  summary: string;
  questions: string[];
  possibleCauses: string[];
  whatToDoNow: string[];
  redFlags: string[];
  isEmergency: boolean;
}

export interface AssistantMessage {
  id: string;
  role: 'assistant';
  content: AIResponseContent;
  rawText?: string;
  timestamp: number;
}

export type Message = UserMessage | AssistantMessage;

export interface Conversation {
  id: string;
  title: string;
  petId?: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

// ============================================
// AI Service Types
// ============================================

export interface AIAnalysisRequest {
  prompt: string;
  imageBase64?: string;
  conversationHistory?: Message[];
}

export interface AIAnalysisResponse {
  success: boolean;
  content: AIResponseContent;
  rawText?: string;
  error?: string;
}

export interface AIProvider {
  analyze: (request: AIAnalysisRequest) => Promise<AIAnalysisResponse>;
  isAvailable: () => boolean;
}

// ============================================
// Safety Types
// ============================================

export interface RedFlagResult {
  isEmergency: boolean;
  detectedFlags: string[];
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export const RED_FLAG_SYMPTOMS = [
  'difficulty breathing',
  'breathing problems',
  'labored breathing',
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
  'unable to defecate',
  'cannot poop',
  'poisoning',
  'poison',
  'ate something toxic',
  'toxic',
  'trauma',
  'hit by car',
  'accident',
  'severe injury',
  'broken bone',
  'extreme lethargy',
  'not moving',
  'very weak',
  'loss of consciousness',
  'bloating',
  'bloated stomach',
  'distended abdomen',
] as const;

// ============================================
// Storage Types
// ============================================

export interface StorageService {
  saveConversation: (conversation: Conversation) => Promise<void>;
  getConversation: (id: string) => Promise<Conversation | null>;
  getAllConversations: () => Promise<Conversation[]>;
  deleteConversation: (id: string) => Promise<void>;
  savePet: (pet: Pet) => Promise<void>;
  getPets: () => Promise<Pet[]>;
  deletePet: (id: string) => Promise<void>;
}

// ============================================
// API Types (Backend Interface)
// ============================================

export interface APIRequest {
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface AnalyzeEndpointRequest {
  prompt: string;
  imageBase64?: string;
  petInfo?: {
    type: PetType;
    breed?: string;
    age?: number;
  };
}

export interface AnalyzeEndpointResponse {
  analysis: AIResponseContent;
  conversationId: string;
}

// ============================================
// UI State Types
// ============================================

export interface CameraState {
  hasPermission: boolean | null;
  isReady: boolean;
  facing: 'front' | 'back';
}

export interface ChatState {
  isLoading: boolean;
  error: string | null;
  inputText: string;
  capturedImage: ImageAttachment | null;
}

// ============================================
// Diet Plan Types
// ============================================

export interface DietPlan {
  id: string;
  petId: string;
  title: string;
  description: string;
  meals: DietMeal[];
  createdAt: number;
  isPremium: boolean;
}

export interface DietMeal {
  name: string;
  time: string;
  ingredients: string[];
  portion: string;
  notes?: string;
}

export interface FreeDietGuidance {
  generalTips: string[];
  foodsToAvoid: string[];
  recommendedFoods: string[];
  feedingSchedule: string;
}
