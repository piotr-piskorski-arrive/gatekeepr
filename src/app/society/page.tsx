'use client';

import { useEffect, useState } from 'react';
import { CryptographicIdentity, verifyCryptographicIdentity } from '@/lib/crypto';
import IdentityManager from '@/components/IdentityManager';


export default function SocietyPage() {
  const [isValid, setIsValid] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cryptographicIdentity, setCryptographicIdentity] = useState<CryptographicIdentity | null>(null);

  useEffect(() => {
    const validateToken = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get('token');
      
      if (token) {
        try {
          const response = await fetch(`/api/validate?token=${token}`);
          if (response.ok) {
            setIsValid(true);
            
            // Try to load cryptographic identity from localStorage
            const storedIdentity = localStorage.getItem('cryptographicIdentity');
            if (storedIdentity) {
              try {
                const identity = JSON.parse(storedIdentity);
                const verified = verifyCryptographicIdentity(identity.key);
                if (verified.isValid) {
                  setCryptographicIdentity(identity);
                }
              } catch (error) {
                console.error('Error loading stored identity:', error);
              }
            }
          } else {
            window.location.href = '/';
          }
        } catch (error) {
          console.error('Error validating token:', error);
          window.location.href = '/';
        }
      } else {
        window.location.href = '/';
      }
      setLoading(false);
    };

    validateToken();
  }, []);

  if (loading) {
    return (
      <div className="gate-container flex items-center justify-center">
        <div className="animate-pulse text-gatekeeper-gold text-xl">Verifying access...</div>
      </div>
    );
  }

  if (!isValid) {
    return null; // Will redirect
  }

  return (
    <div className="gate-container">
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mysterious-text mb-4 animate-glow">
              The Ancient Order
            </h1>
            <p className="text-xl text-gray-300">
              Welcome, seeker. You have proven yourself worthy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gatekeeper-accent/20 backdrop-blur-sm p-6 rounded-lg border border-gatekeeper-gold/30">
              <h3 className="text-xl font-bold mysterious-text mb-3">Wisdom</h3>
              <p className="text-gray-300">
                Ancient knowledge preserved through generations, now accessible to those who demonstrate true understanding.
              </p>
            </div>
            
            <div className="bg-gatekeeper-accent/20 backdrop-blur-sm p-6 rounded-lg border border-gatekeeper-gold/30">
              <h3 className="text-xl font-bold mysterious-text mb-3">Community</h3>
              <p className="text-gray-300">
                Connect with fellow seekers who have passed the Gatekeeper's test and walk the path of enlightenment.
              </p>
            </div>
            
            <div className="bg-gatekeeper-accent/20 backdrop-blur-sm p-6 rounded-lg border border-gatekeeper-gold/30">
              <h3 className="text-xl font-bold mysterious-text mb-3">Purpose</h3>
              <p className="text-gray-300">
                Join our mission to protect and share knowledge that can elevate humanity to higher consciousness.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="bg-gatekeeper-mysterious/50 p-8 rounded-lg border border-gatekeeper-gold/20">
                <h2 className="text-2xl font-bold mysterious-text mb-4">Your Journey Begins</h2>
                <p className="text-gray-300 mb-6">
                  The Gatekeeper saw potential in you. The first test is complete, but the path of knowledge is endless.
                </p>
                <div className="space-y-4">
                  <button className="gatekeeper-button w-full max-w-xs">
                    Begin Your Initiation
                  </button>
                  <button className="gatekeeper-button w-full max-w-xs">
                    Explore the Archives
                  </button>
                  <button className="gatekeeper-button w-full max-w-xs">
                    Meet Other Members
                  </button>
                </div>
              </div>
            </div>

            <div>
              {cryptographicIdentity ? (
                <IdentityManager 
                  currentIdentity={cryptographicIdentity}
                  onIdentityUpdate={setCryptographicIdentity}
                />
              ) : (
                <div className="bg-gatekeeper-accent/20 backdrop-blur-sm p-6 rounded-lg border border-gatekeeper-gold/30">
                  <h3 className="text-xl font-bold mysterious-text mb-4">Cryptographic Identity</h3>
                  <p className="text-gray-300">
                    Your cryptographic identity is being prepared. This will encode your chosen name and provide anonymous access to the society.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-gray-400">
              "The wise seek not to possess knowledge, but to be possessed by it."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}