'use client';

import { useState } from 'react';
import { CryptographicIdentity, verifyCryptographicIdentity, updateChosenName, formatIdentityDisplay } from '@/lib/crypto';

interface IdentityManagerProps {
  currentIdentity: CryptographicIdentity;
  onIdentityUpdate: (newIdentity: CryptographicIdentity) => void;
}

export default function IdentityManager({ currentIdentity, onIdentityUpdate }: IdentityManagerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleNameChange = async () => {
    if (!newName.trim() || isUpdating) return;

    setIsUpdating(true);
    
    try {
      const newIdentity = updateChosenName(currentIdentity.key, newName.trim());
      if (newIdentity) {
        // Store new identity in localStorage
        localStorage.setItem('cryptographicIdentity', JSON.stringify(newIdentity));
        onIdentityUpdate(newIdentity);
        setIsEditing(false);
        setNewName('');
      } else {
        alert('Failed to update identity. Please try again.');
      }
    } catch (error) {
      console.error('Error updating identity:', error);
      alert('Failed to update identity. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const copyKeyToClipboard = () => {
    navigator.clipboard.writeText(currentIdentity.key);
    alert('Cryptographic key copied to clipboard!');
  };

  const exportIdentity = () => {
    const identityData = {
      key: currentIdentity.key,
      anonymousId: currentIdentity.anonymousId,
      chosenName: currentIdentity.chosenName,
      createdAt: currentIdentity.createdAt,
      exportDate: Date.now()
    };
    
    const blob = new Blob([JSON.stringify(identityData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gatekeeper-identity-${currentIdentity.anonymousId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isEditing) {
    return (
      <div className="max-w-md mx-auto p-6 bg-gatekeeper-accent/20 backdrop-blur-sm rounded-lg border border-gatekeeper-gold/30">
        <h3 className="text-xl font-bold mysterious-text mb-4">Update Your Name</h3>
        <p className="text-gray-300 mb-4">
          Changing your name will generate a new cryptographic identity key. Your old key will no longer be valid.
        </p>
        
        <div className="space-y-4">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Enter new name..."
            className="w-full px-4 py-3 bg-gatekeeper-dark/50 border border-gatekeeper-gold/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gatekeeper-gold"
            maxLength={50}
          />
          
          <div className="flex gap-3">
            <button
              onClick={handleNameChange}
              disabled={!newName.trim() || isUpdating}
              className="gatekeeper-button flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUpdating ? 'Updating...' : 'Update Name'}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="gatekeeper-button flex-1"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-gatekeeper-accent/20 backdrop-blur-sm rounded-lg border border-gatekeeper-gold/30">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold mysterious-text mb-2">Your Cryptographic Identity</h3>
        <div className="text-gatekeeper-gold font-mono text-lg">
          {formatIdentityDisplay(currentIdentity)}
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-gatekeeper-dark/50 rounded-lg border border-gatekeeper-gold/20">
          <p className="text-sm text-gray-400 mb-2">Anonymous ID</p>
          <p className="font-mono text-gatekeeper-gold break-all">
            {currentIdentity.anonymousId}
          </p>
        </div>

        <div className="p-4 bg-gatekeeper-dark/50 rounded-lg border border-gatekeeper-gold/20">
          <p className="text-sm text-gray-400 mb-2">Chosen Name</p>
          <p className="text-white">{currentIdentity.chosenName}</p>
        </div>

        <div className="p-4 bg-gatekeeper-dark/50 rounded-lg border border-gatekeeper-gold/20">
          <p className="text-sm text-gray-400 mb-2">Member Since</p>
          <p className="text-white">
            {new Date(currentIdentity.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={copyKeyToClipboard}
            className="gatekeeper-button text-sm"
          >
            📋 Copy Key
          </button>
          <button
            onClick={exportIdentity}
            className="gatekeeper-button text-sm"
          >
            💾 Export
          </button>
        </div>

        <button
          onClick={() => setIsEditing(true)}
          className="gatekeeper-button w-full"
        >
          ✏️ Change Name
        </button>

        <div className="text-xs text-gray-400 text-center">
          <p>🔐 Your identity is cryptographically secured</p>
          <p>🎭 You remain anonymous to other members</p>
          <p>🔑 Keep your cryptographic key safe</p>
        </div>
      </div>
    </div>
  );
}