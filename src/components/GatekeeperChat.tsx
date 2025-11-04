'use client';

import { useState, useEffect } from 'react';
import { UserSession, ConversationMessage } from '@/types';
import { CryptographicIdentity } from '@/lib/crypto';
import NameSelection from './NameSelection';

interface GatekeeperChatProps {
  session: UserSession;
  onSessionUpdate: (session: UserSession) => void;
}

export default function GatekeeperChat({ session, onSessionUpdate }: GatekeeperChatProps) {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showNameSelection, setShowNameSelection] = useState(false);
  const [cryptographicIdentity, setCryptographicIdentity] = useState<CryptographicIdentity | undefined>();

  const initialMessage: ConversationMessage = {
    role: 'gatekeeper',
    content: "I am the Gatekeeper. For centuries, I have guarded the entrance to the Ancient Order. Many seek entry, but few are worthy. Tell me, seeker... what brings you to this threshold?",
    timestamp: Date.now()
  };

  useEffect(() => {
    if (session.conversation.length === 0) {
      onSessionUpdate({
        ...session,
        conversation: [initialMessage]
      });
    } else {
      setIsComplete(session.status !== 'pending');
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading || isComplete) return;

    const userMessage: ConversationMessage = {
      role: 'user',
      content: message,
      timestamp: Date.now()
    };

    const updatedConversation = [...session.conversation, userMessage];
    onSessionUpdate({ ...session, conversation: updatedConversation });
    setMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gatekeeper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: session.id,
          message: message,
          conversation: updatedConversation
        })
      });

      const data = await response.json();
      
      const gatekeeperMessage: ConversationMessage = {
        role: 'gatekeeper',
        content: data.message,
        timestamp: Date.now()
      };

      const finalConversation = [...updatedConversation, gatekeeperMessage];
      onSessionUpdate({ ...session, conversation: finalConversation });

      if (data.decision === 'approve') {
        setIsComplete(true);
        if (!cryptographicIdentity) {
          setShowNameSelection(true);
        } else {
          setTimeout(() => {
            window.location.href = `/society?token=${data.accessToken}`;
          }, 3000);
        }
      } else if (data.decision === 'reject') {
        setIsComplete(true);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNameSubmit = async (name: string) => {
    try {
      const response = await fetch('/api/gatekeeper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: session.id,
          message: "NAME_SELECTED",
          conversation: session.conversation,
          chosenName: name
        })
      });

      const data = await response.json();
      if (data.cryptographicIdentity) {
        setCryptographicIdentity(data.cryptographicIdentity);
        setShowNameSelection(false);
        setTimeout(() => {
          window.location.href = `/society?token=${data.accessToken}`;
        }, 2000);
      }
    } catch (error) {
      console.error('Error creating identity:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-gatekeeper-accent/20 backdrop-blur-sm rounded-lg p-6 border border-gatekeeper-gold/30">
        <h2 className="text-2xl font-bold mysterious-text mb-6 text-center">The Gatekeeper's Chamber</h2>
        
        <div className="h-96 overflow-y-auto mb-6 p-4 bg-gatekeeper-dark/50 rounded-lg border border-gatekeeper-gold/20">
          {session.conversation.map((msg, index) => (
            <div key={index} className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
              <div className={`inline-block p-3 rounded-lg max-w-xs ${
                msg.role === 'user' 
                  ? 'bg-gatekeeper-gold/20 text-white' 
                  : 'bg-gatekeeper-mysterious text-gatekeeper-gold'
              }`}>
                <p className="text-sm">{msg.content}</p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="text-left">
              <div className="inline-block p-3 rounded-lg bg-gatekeeper-mysterious text-gatekeeper-gold">
                <p className="text-sm animate-pulse">The Gatekeeper considers your words...</p>
              </div>
            </div>
          )}
        </div>

        {!isComplete && (
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Speak with wisdom and clarity..."
              className="flex-1 px-4 py-3 bg-gatekeeper-dark/50 border border-gatekeeper-gold/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gatekeeper-gold"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="gatekeeper-button disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Speaking...' : 'Speak'}
            </button>
          </form>
        )}

        {showNameSelection && (
          <NameSelection 
            onNameSubmit={handleNameSubmit}
            cryptographicIdentity={cryptographicIdentity}
          />
        )}

        {isComplete && session.status === 'approved' && !showNameSelection && (
          <div className="text-center p-6 bg-green-900/20 rounded-lg border border-green-500/30">
            <h3 className="text-xl font-bold text-green-400 mb-2">Access Granted</h3>
            <p className="text-green-300">The Gatekeeper has found you worthy. Redirecting to the Ancient Order...</p>
          </div>
        )}

        {isComplete && session.status === 'rejected' && (
          <div className="text-center p-6 bg-red-900/20 rounded-lg border border-red-500/30">
            <h3 className="text-xl font-bold text-red-400 mb-2">Access Denied</h3>
            <p className="text-red-300">The Gatekeeper has deemed you unworthy. Perhaps in another lifetime...</p>
          </div>
        )}
      </div>
    </div>
  );
}