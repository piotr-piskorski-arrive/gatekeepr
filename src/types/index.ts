import { CryptographicIdentity } from '@/lib/crypto';

export interface UserSession {
  id: string;
  status: 'pending' | 'approved' | 'rejected';
  conversation: ConversationMessage[];
  startTime: number;
  endTime?: number;
  accessToken?: string;
  cryptographicIdentity?: CryptographicIdentity;
}

export interface ConversationMessage {
  role: 'user' | 'gatekeeper';
  content: string;
  timestamp: number;
}

export interface GatekeeperResponse {
  decision: 'approve' | 'reject' | 'continue';
  message: string;
  reasoning?: string;
}