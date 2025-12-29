// This file mocks the Firebase Auth object for demonstration purposes.
// In a real application, you would remove this file and use the actual Firebase SDK.

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

// In-memory "database" and state
let MOCK_USERS: { [email: string]: { uid: string, password_hash: string, displayName: string } } = {
  'user@example.com': { uid: 'mock_uid_123', password_hash: 'password123', displayName: 'Mock User' }
};
let MOCK_CURRENT_USER: User | null = null;
let AUTH_STATE_CALLBACK: (user: User | null) => void = () => {};

export const MOCK_AUTH = {
  
  get currentUser() {
    return MOCK_CURRENT_USER;
  },

  onAuthStateChanged(callback: (user: User | null) => void) {
    AUTH_STATE_CALLBACK = callback;
    // Simulate initial state check
    setTimeout(() => AUTH_STATE_CALLBACK(MOCK_CURRENT_USER), 100);
  },

  async createUserWithEmailAndPassword(email: string, password: string, displayName: string): Promise<{ user: User, error?: string }> {
    if (password.length < 6) {
      throw { code: 'auth/weak-password' };
    }
    if (MOCK_USERS[email]) {
      throw { code: 'auth/email-already-in-use' };
    }

    const uid = `mock_uid_${Date.now()}`;
    MOCK_USERS[email] = { uid, password_hash: password, displayName };
    
    const newUser: User = { uid, email, displayName };
    MOCK_CURRENT_USER = newUser;
    
    // Simulate async behavior and notify listener
    await new Promise(res => setTimeout(res, 500));
    AUTH_STATE_CALLBACK(newUser);
    
    return { user: newUser };
  },

  async signInWithEmailAndPassword(email: string, password: string): Promise<{ user: User, error?: string }> {
    const storedUser = MOCK_USERS[email];
    if (!storedUser || storedUser.password_hash !== password) {
      throw { code: 'auth/invalid-credential' };
    }
    
    const user: User = { uid: storedUser.uid, email, displayName: storedUser.displayName };
    MOCK_CURRENT_USER = user;

    // Simulate async behavior and notify listener
    await new Promise(res => setTimeout(res, 500));
    AUTH_STATE_CALLBACK(user);
    
    return { user };
  },

  async signOut(): Promise<void> {
    MOCK_CURRENT_USER = null;
    // Simulate async behavior and notify listener
    await new Promise(res => setTimeout(res, 300));
    AUTH_STATE_CALLBACK(null);
  },

  async getIdToken(): Promise<string> {
    if (MOCK_CURRENT_USER) {
      // In a real app, this is a long, secure JWT. Here, it's a simple mock.
      const payload = { uid: MOCK_CURRENT_USER.uid, email: MOCK_CURRENT_USER.email };
      return `mock_header.${btoa(JSON.stringify(payload))}.mock_signature`;
    }
    return '';
  }
};
