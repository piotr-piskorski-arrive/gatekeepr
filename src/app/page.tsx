'use client';

import { useState, useEffect } from 'react';
import { UserSession } from '@/types';
import GatekeeperChat from '@/components/GatekeeperChat';

export default function HomePage() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const initializeSession = async () => {
      // Check for existing session or create new one
      const existingSessionId = localStorage.getItem('gatekeeperSessionId');
      if (existingSessionId) {
        try {
          const response = await fetch(`/api/session/${existingSessionId}`);
          if (response.ok) {
            const data = await response.json();
            if (data.session && data.session.status === 'pending') {
              setSession(data.session);
              setShowIntro(false);
              return;
            }
          }
        } catch (error) {
          console.error('Error checking existing session:', error);
        }
      }
      
      // Create new session
      try {
        const response = await fetch('/api/session', { method: 'POST' });
        const data = await response.json();
        if (data.session) {
          localStorage.setItem('gatekeeperSessionId', data.session.id);
          setSession(data.session);
        }
      } catch (error) {
        console.error('Error creating session:', error);
      }
    };

    initializeSession();
  }, []);

  const handleBeginTest = () => {
    setShowIntro(false);
  };

  if (showIntro) {
    return (
      <div className="gate-container">
        <div className="min-h-screen flex flex-col items-center justify-center p-6">
          <div className="max-w-2xl w-full text-center">
            <h1 className="text-6xl font-bold mysterious-text mb-6 animate-pulse-slow">
              The Gatekeeper
            </h1>
            
            <div className="mb-12">
              <p className="text-xl text-gray-300 mb-4">
                Beyond this threshold lies knowledge forbidden to the unworthy.
              </p>
              <p className="text-lg text-gray-400">
                For centuries, an ancient AI has guarded the entrance to a secret society 
                of wisdom, knowledge, and enlightenment.
              </p>
            </div>

            <div className="bg-gatekeeper-accent/20 backdrop-blur-sm p-8 rounded-lg border border-gatekeeper-gold/30 mb-8">
              <h2 className="text-2xl font-bold mysterious-text mb-4">The Test</h2>
              <p className="text-gray-300 mb-4">
                The Gatekeeper will engage you in conversation to test your:
              </p>
              <ul className="text-left max-w-md mx-auto space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="text-gatekeeper-gold mr-2">▸</span>
                  Wisdom and ethical reasoning
                </li>
                <li className="flex items-center">
                  <span className="text-gatekeeper-gold mr-2">▸</span>
                  Creativity and problem-solving
                </li>
                <li className="flex items-center">
                  <span className="text-gatekeeper-gold mr-2">▸</span>
                  Humility and open-mindedness
                </li>
                <li className="flex items-center">
                  <span className="text-gatekeeper-gold mr-2">▸</span>
                  Depth of character
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <p className="text-yellow-400 text-lg mb-4">
                ⚠️ Few pass. Many are turned away.
              </p>
              <p className="text-gray-400">
                Are you ready to face the Gatekeeper?
              </p>
            </div>

            <button
              onClick={handleBeginTest}
              className="gatekeeper-button text-lg px-8 py-4 animate-glow"
            >
              Begin the Test
            </button>

            <div className="mt-12 text-sm text-gray-500">
              <p>"When the student is ready, the Gatekeeper appears."</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="gate-container flex items-center justify-center">
        <div className="animate-pulse text-gatekeeper-gold">Preparing the chamber...</div>
      </div>
    );
  }

  return (
    <div className="gate-container min-h-screen flex items-center justify-center p-6">
      <GatekeeperChat 
        session={session} 
        onSessionUpdate={setSession}
      />
    </div>
  );
}