/**
 * FuturePath Authentication & Secure Storage Service
 * Supports username and password only authentication (no email required).
 * Uses Web Crypto API (PBKDF2 with SHA-256 and cryptographic salting) for secure client-side password hashing.
 */

export interface StudentUserData {
  username: string;
  fullName: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
  currentClass: string; // 'Class 10' | 'Class 11' | 'Class 12' | 'College'
  preferredStream?: string;
  targetCareer?: string;
  targetCity?: string;
  bookmarkedCollegeIds: string[];
  roadmapCompletedMilestones: string[];
  lastQuizResult?: {
    topStreamId: string;
    topStreamName: string;
    matchPercentage: number;
    date: string;
  };
  notes: string;
}

export interface AuthState {
  user: StudentUserData | null;
  isAuthenticated: boolean;
}

const STORAGE_USERS_KEY = 'futurepath_registered_users';
const STORAGE_CURRENT_SESSION_KEY = 'futurepath_active_session';

// Helper: Generate a cryptographically random salt
function generateSalt(): string {
  const array = new Uint8Array(16);
  window.crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

// Helper: Convert string to BufferSource
function str2ab(str: string): BufferSource {
  return new TextEncoder().encode(str) as unknown as BufferSource;
}

// Helper: Convert ArrayBuffer to Hex string
function ab2hex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Secure PBKDF2 Password Hashing using Web Crypto API
export async function hashPassword(password: string, salt: string): Promise<string> {
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    str2ab(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits', 'deriveKey']
  );

  const derivedBits = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: str2ab(salt),
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    256
  );

  return ab2hex(derivedBits);
}

// Load all registered users from storage
function getStoredUsers(): Record<string, StudentUserData> {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

// Save all registered users to storage
function saveStoredUsers(users: Record<string, StudentUserData>): void {
  try {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  } catch (err) {
    console.error('Failed to save users to storage', err);
  }
}

// Validation rules
export function validateUsername(username: string): { isValid: boolean; error?: string } {
  const trimmed = username.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Username is required.' };
  }
  if (trimmed.length < 3) {
    return { isValid: false, error: 'Username must be at least 3 characters.' };
  }
  if (trimmed.length > 24) {
    return { isValid: false, error: 'Username cannot exceed 24 characters.' };
  }
  // Allow letters, numbers, underscores, and dots (no @ or email syntax required)
  const usernameRegex = /^[a-zA-Z0-9_.]+$/;
  if (!usernameRegex.test(trimmed)) {
    return {
      isValid: false,
      error: 'Username can only contain letters, numbers, underscores, and periods.'
    };
  }
  return { isValid: true };
}

export function validatePassword(password: string): { isValid: boolean; error?: string } {
  if (!password) {
    return { isValid: false, error: 'Password is required.' };
  }
  if (password.length < 6) {
    return { isValid: false, error: 'Password must be at least 6 characters long.' };
  }
  return { isValid: true };
}

// Authentication Service Methods
export const authService = {
  // Get active session
  getCurrentUser(): StudentUserData | null {
    try {
      const username = localStorage.getItem(STORAGE_CURRENT_SESSION_KEY);
      if (!username) return null;
      const users = getStoredUsers();
      return users[username.toLowerCase()] || null;
    } catch {
      return null;
    }
  },

  // Register new student (username + password only, no email)
  async register(
    username: string,
    password: string,
    fullName: string,
    currentClass: string = 'Class 10',
    autoLogin: boolean = false
  ): Promise<{ success: boolean; error?: string; user?: StudentUserData }> {
    if (!fullName || !fullName.trim()) {
      return { success: false, error: 'Please enter your full name.' };
    }

    const usernameValidation = validateUsername(username);
    if (!usernameValidation.isValid) {
      return { success: false, error: usernameValidation.error };
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      return { success: false, error: passwordValidation.error };
    }

    const cleanUsername = username.trim().toLowerCase();
    const users = getStoredUsers();

    if (users[cleanUsername]) {
      return { success: false, error: 'This username is already taken. Please pick another unique username.' };
    }

    // Cryptographic Salting and Hashing
    const salt = generateSalt();
    const passwordHash = await hashPassword(password, salt);

    const newUser: StudentUserData = {
      username: cleanUsername,
      fullName: fullName.trim(),
      passwordHash,
      salt,
      createdAt: new Date().toISOString(),
      currentClass,
      preferredStream: 'pcm',
      targetCareer: 'Software Engineer & Full-Stack Developer',
      targetCity: 'Delhi',
      bookmarkedCollegeIds: ['iit-delhi', 'srcc-delhi'],
      roadmapCompletedMilestones: [],
      notes: ''
    };

    users[cleanUsername] = newUser;
    saveStoredUsers(users);

    if (autoLogin) {
      localStorage.setItem(STORAGE_CURRENT_SESSION_KEY, cleanUsername);
    }

    return { success: true, user: newUser };
  },

  // Login with username + password
  async login(
    username: string,
    password: string
  ): Promise<{ success: boolean; error?: string; user?: StudentUserData }> {
    const cleanUsername = username.trim().toLowerCase();
    if (!cleanUsername) {
      return { success: false, error: 'Please enter your username.' };
    }
    if (!password) {
      return { success: false, error: 'Please enter your password.' };
    }

    const users = getStoredUsers();
    const user = users[cleanUsername];

    if (!user) {
      return { success: false, error: 'Username not found. Please register an account first.' };
    }

    // Hash provided password with user's specific salt
    const computedHash = await hashPassword(password, user.salt);

    if (computedHash !== user.passwordHash) {
      return { success: false, error: 'Incorrect password. Please try again.' };
    }

    // Establish session
    localStorage.setItem(STORAGE_CURRENT_SESSION_KEY, cleanUsername);

    return { success: true, user };
  },

  // Logout
  logout(): void {
    localStorage.removeItem(STORAGE_CURRENT_SESSION_KEY);
  },

  // Update profile data
  updateProfile(updates: Partial<StudentUserData>): StudentUserData | null {
    const currentUser = this.getCurrentUser();
    if (!currentUser) return null;

    const users = getStoredUsers();
    const updatedUser: StudentUserData = {
      ...currentUser,
      ...updates,
      // prevent overriding credentials directly via updateProfile
      username: currentUser.username,
      passwordHash: currentUser.passwordHash,
      salt: currentUser.salt
    };

    users[currentUser.username] = updatedUser;
    saveStoredUsers(users);
    return updatedUser;
  },

  // Change Password
  async changePassword(oldPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      return { success: false, error: 'No active session.' };
    }

    const checkHash = await hashPassword(oldPassword, currentUser.salt);
    if (checkHash !== currentUser.passwordHash) {
      return { success: false, error: 'Current password does not match.' };
    }

    const passwordVal = validatePassword(newPassword);
    if (!passwordVal.isValid) {
      return { success: false, error: passwordVal.error };
    }

    const newSalt = generateSalt();
    const newHash = await hashPassword(newPassword, newSalt);

    const users = getStoredUsers();
    users[currentUser.username] = {
      ...currentUser,
      salt: newSalt,
      passwordHash: newHash
    };
    saveStoredUsers(users);

    return { success: true };
  }
};
