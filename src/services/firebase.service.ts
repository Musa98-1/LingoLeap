import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// --- REMOVE THIS MOCK AND UNCOMMENT THE FIREBASE IMPORTS BELOW ---
import { MOCK_AUTH } from './firebase.mock';
// import { initializeApp, FirebaseApp } from 'firebase/app';
// import { getAuth, Auth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, User as FirebaseUser } from 'firebase/auth';
// --------------------------------------------------------------------

// Custom User object to be used throughout the app
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

// --- REPLACE WITH YOUR ACTUAL FIREBASE CONFIG ---
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
// ------------------------------------------------

@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  // private app: FirebaseApp;
  // private auth: Auth;
  private auth = MOCK_AUTH; // <-- REMOVE THIS LINE

  private authStateSubject = new BehaviorSubject<User | null>(null);
  public authState$ = this.authStateSubject.asObservable();

  constructor() {
    // --- UNCOMMENT THE FOLLOWING LINES FOR REAL FIREBASE INTEGRATION ---
    // this.app = initializeApp(firebaseConfig);
    // this.auth = getAuth(this.app);

    // onAuthStateChanged(this.auth, (firebaseUser: FirebaseUser | null) => {
    //   if (firebaseUser) {
    //     const user: User = {
    //       uid: firebaseUser.uid,
    //       email: firebaseUser.email,
    //       displayName: firebaseUser.displayName
    //     };
    //     this.authStateSubject.next(user);
    //   } else {
    //     this.authStateSubject.next(null);
    //   }
    // });
    // --- END OF REAL FIREBASE CODE ---

    // --- MOCK IMPLEMENTATION (REMOVE FOR PRODUCTION) ---
    this.auth.onAuthStateChanged((user: User | null) => {
      this.authStateSubject.next(user);
    });
    // --- END OF MOCK ---
  }

  async signUp(email: string, password: string, displayName: string): Promise<{ user?: User, error?: string }> {
    try {
      // --- UNCOMMENT FOR REAL FIREBASE ---
      // const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
      // await updateProfile(userCredential.user, { displayName });
      // const { uid } = userCredential.user;
      // return { user: { uid, email, displayName } };
      // ---------------------------------
      
      // --- MOCK IMPLEMENTATION (REMOVE FOR PRODUCTION) ---
      return await this.auth.createUserWithEmailAndPassword(email, password, displayName);
      // --- END OF MOCK ---
    } catch (error: any) {
      return { error: error.code || 'An unknown error occurred.' };
    }
  }

  async signIn(email: string, password: string): Promise<{ user?: User, error?: string }> {
    try {
        // --- UNCOMMENT FOR REAL FIREBASE ---
        // const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
        // const { uid, displayName } = userCredential.user;
        // return { user: { uid, email, displayName } };
        // ---------------------------------

        // --- MOCK IMPLEMENTATION (REMOVE FOR PRODUCTION) ---
        return await this.auth.signInWithEmailAndPassword(email, password);
        // --- END OF MOCK ---
    } catch (error: any) {
      return { error: error.code || 'An unknown error occurred.' };
    }
  }

  async signOut(): Promise<void> {
    try {
      await this.auth.signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  }
  
  async getIdToken(): Promise<string | null> {
    const user = this.auth.currentUser;
    if (user) {
        try {
            // --- UNCOMMENT FOR REAL FIREBASE ---
            // return await user.getIdToken(true); // true forces a refresh
            // --- END OF REAL FIREBASE ---
            
            // --- MOCK IMPLEMENTATION (REMOVE FOR PRODUCTION) ---
            return await this.auth.getIdToken();
            // --- END OF MOCK ---
        } catch(error) {
            console.error("Error getting ID token:", error);
            return null;
        }
    }
    return null;
  }
}
