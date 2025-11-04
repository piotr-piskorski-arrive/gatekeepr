import { v4 as uuidv4 } from 'uuid';
import { UserSession } from '@/types';
import { generateCryptographicIdentity, CryptographicIdentity } from '@/lib/crypto';

const sessions = new Map<string, UserSession>();

export function createSession(): UserSession {
  const session: UserSession = {
    id: uuidv4(),
    status: 'pending',
    conversation: [],
    startTime: Date.now()
  };
  
  sessions.set(session.id, session);
  return session;
}

export function getSession(id: string): UserSession | undefined {
  return sessions.get(id);
}

export function updateSession(id: string, updates: Partial<UserSession>): UserSession | undefined {
  const session = sessions.get(id);
  if (!session) return undefined;
  
  const updatedSession = { ...session, ...updates };
  sessions.set(id, updatedSession);
  return updatedSession;
}

export function approveSession(id: string, chosenName?: string): { accessToken: string; cryptographicIdentity?: CryptographicIdentity } {
  const accessToken = uuidv4();
  let cryptographicIdentity;
  
  if (chosenName) {
    cryptographicIdentity = generateCryptographicIdentity(chosenName);
    updateSession(id, { 
      status: 'approved', 
      endTime: Date.now(),
      accessToken,
      cryptographicIdentity
    });
  } else {
    updateSession(id, { 
      status: 'approved', 
      endTime: Date.now(),
      accessToken
    });
  }
  
  return { accessToken, cryptographicIdentity };
}

export function rejectSession(id: string): void {
  updateSession(id, { 
    status: 'rejected', 
    endTime: Date.now() 
  });
}

export function validateAccess(accessToken: string): boolean {
  for (const session of sessions.values()) {
    if (session.accessToken === accessToken && session.status === 'approved') {
      // Check if token is still valid (24 hours)
      const isValid = Date.now() - session.endTime! < 24 * 60 * 60 * 1000;
      return isValid;
    }
  }
  return false;
}