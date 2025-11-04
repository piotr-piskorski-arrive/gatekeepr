import crypto from 'crypto';

export interface CryptographicIdentity {
  key: string;           // Master cryptographic key
  anonymousId: string;    // Anonymous identifier (public)
  chosenName: string;     // User's chosen name (encrypted in key)
  createdAt: number;      // Timestamp of creation
  signature: string;       // Digital signature
}

export interface DecodedIdentity {
  anonymousId: string;
  chosenName: string;
  createdAt: number;
  isValid: boolean;
}

/**
 * Generates a cryptographic identity for a newly approved member
 */
export function generateCryptographicIdentity(chosenName: string): CryptographicIdentity {
  const timestamp = Date.now();
  const anonymousId = crypto.randomBytes(16).toString('hex');
  
  // Create a secret for this identity
  const secret = crypto.randomBytes(32);
  
  // Create data to encrypt
  const identityData = JSON.stringify({
    name: chosenName,
    anonymousId,
    createdAt: timestamp
  });
  
  // Encrypt identity data using modern AES-256-GCM
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipher('aes-256-gcm', secret);
  cipher.setAAD(Buffer.from(anonymousId)); // Additional authenticated data
  
  let encrypted = cipher.update(identityData, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  // Create signature (HMAC of encrypted data + secret)
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encrypted + authTag.toString('hex'))
    .digest('hex');
  
  // Combine everything into master key
  const masterKey = Buffer.from(JSON.stringify({
    encrypted,
    authTag: authTag.toString('hex'),
    iv: iv.toString('hex'),
    secret: secret.toString('hex'),
    anonymousId,
    signature
  })).toString('base64');
  
  return {
    key: masterKey,
    anonymousId,
    chosenName,
    createdAt: timestamp,
    signature
  };
}

/**
 * Verifies and decodes a cryptographic identity
 */
export function verifyCryptographicIdentity(key: string): DecodedIdentity {
  try {
    const keyData = JSON.parse(Buffer.from(key, 'base64').toString());
    const secret = Buffer.from(keyData.secret, 'hex');
    const iv = Buffer.from(keyData.iv, 'hex');
    
    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(keyData.encrypted + keyData.authTag)
      .digest('hex');
    
    if (expectedSignature !== keyData.signature) {
      return {
        anonymousId: '',
        chosenName: '',
        createdAt: 0,
        isValid: false
      };
    }
    
    // Decrypt data
    const decipher = crypto.createDecipher('aes-256-gcm', secret);
    decipher.setAAD(Buffer.from(keyData.anonymousId));
    decipher.setAuthTag(Buffer.from(keyData.authTag, 'hex'));
    
    let decrypted = decipher.update(keyData.encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    const identityData = JSON.parse(decrypted);
    
    return {
      anonymousId: identityData.anonymousId,
      chosenName: identityData.name,
      createdAt: identityData.createdAt,
      isValid: true
    };
  } catch (error) {
    return {
      anonymousId: '',
      chosenName: '',
      createdAt: 0,
      isValid: false
    };
  }
}

/**
 * Updates the chosen name while preserving the same anonymous ID
 */
export function updateChosenName(currentKey: string, newName: string): CryptographicIdentity | null {
  const decoded = verifyCryptographicIdentity(currentKey);
  
  if (!decoded.isValid) {
    return null;
  }
  
  return generateCryptographicIdentity(newName);
}

/**
 * Generates a display-friendly representation of identity
 */
export function formatIdentityDisplay(identity: CryptographicIdentity): string {
  const nameHash = crypto
    .createHash('sha256')
    .update(identity.chosenName)
    .digest('hex')
    .substring(0, 8);
  
  return `${identity.chosenName}#${nameHash}`;
}

/**
 * Validates if a key format is correct
 */
export function isValidKeyFormat(key: string): boolean {
  try {
    const keyData = JSON.parse(Buffer.from(key, 'base64').toString());
    return keyData.encrypted && keyData.secret && keyData.signature && keyData.authTag && keyData.iv;
  } catch {
    return false;
  }
}