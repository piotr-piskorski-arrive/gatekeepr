'use client';

import { useState } from 'react';
import { CryptographicIdentity } from '@/lib/crypto';

interface NameSelectionProps {
  onNameSubmit: (name: string) => void;
  cryptographicIdentity?: CryptographicIdentity;
}

export default function NameSelection({ onNameSubmit, cryptographicIdentity }: NameSelectionProps) {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isSubmitting) return;

    setIsSubmitting(true);
    onNameSubmit(name.trim());
  };

  if (cryptographicIdentity) {
    return (
      <div className="max-w-md mx-auto p-6 bg-gatekeeper-accent/20 backdrop-blur-sm rounded-lg border border-gatekeeper-gold/30">
        <div className="text-center">
          <h2 className="text-2xl font-bold mysterious-text mb-4">Identity Established</h2>
          <div className="mb-6 p-4 bg-gatekeeper-dark/50 rounded-lg border border-gatekeeper-gold/20">
            <p className="text-gatekeeper-gold font-mono text-sm mb-2">
              {cryptographicIdentity.anonymousId}
            </p>
            <p className="text-gray-300">
              Your cryptographic identity has been created. This key encodes your chosen name and anonymous identifier.
            </p>
          </div>
          <div className="text-sm text-gray-400">
            <p className="mb-2">🔐 Your identity is cryptographically secured</p>
            <p className="mb-2">🎭 You remain anonymous to other members</p>
            <p>🔑 Save your key securely to access the society</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-gatekeeper-accent/20 backdrop-blur-sm rounded-lg border border-gatekeeper-gold/30">
      <div className="text-center">
        <h2 className="text-2xl font-bold mysterious-text mb-4">Choose Your Name</h2>
        <p className="text-gray-300 mb-6">
          You have been found worthy. Choose the name by which you'll be known in the Ancient Order.
          This will be cryptographically encoded in your identity key.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your chosen name..."
            className="w-full px-4 py-3 bg-gatekeeper-dark/50 border border-gatekeeper-gold/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gatekeeper-gold"
            maxLength={50}
            disabled={isSubmitting}
          />
          
          <div className="text-sm text-gray-400">
            <p>• This name will be visible to other society members</p>
            <p>• You can change it later (generates new key)</p>
            <p>• Your real identity remains anonymous</p>
          </div>
          
          <button
            type="submit"
            disabled={!name.trim() || isSubmitting}
            className="gatekeeper-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating Identity...' : 'Create My Identity'}
          </button>
        </form>
      </div>
    </div>
  );
}