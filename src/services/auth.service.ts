import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseService, User } from './firebase.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private firebaseService = inject(FirebaseService);

  // --- State Signals ---
  currentUser = signal<User | null>(null);
  isAuthenticated = computed(() => !!this.currentUser());
  profilePictureUrl = signal<string | null>(null);
  
  // --- Asynchronous Operation State ---
  isLoading = signal(false);
  authError = signal<string | null>(null);

  constructor() {
    // Subscribe to Firebase auth state changes
    this.firebaseService.authState$.subscribe(user => {
      this.currentUser.set(user);
      if (user) {
        this.loadProfilePicture(user.uid);
        // On login, navigate away from auth page
        if(this.router.url.includes('/auth')) {
          this.router.navigate(['/']);
        }
      } else {
        // On logout, ensure user is on the auth page
        this.router.navigate(['/auth']);
      }
    });

    // Effect to clear errors on route changes or auth state changes
    effect(() => {
        this.isAuthenticated(); // Depend on this signal
        this.router.routerState; // A way to react to route changes (though imperfect)
        this.authError.set(null);
    });
  }

  private async loadProfilePicture(uid: string) {
    const pic = localStorage.getItem(`profilePic_${uid}`);
    this.profilePictureUrl.set(pic || null);
  }

  // --- Authentication Methods ---

  async login(email: string, password: string): Promise<void> {
    this.isLoading.set(true);
    this.authError.set(null);
    const result = await this.firebaseService.signIn(email, password);
    if (result.error) {
      this.authError.set(result.error);
    }
    this.isLoading.set(false);
  }

  async register(username: string, email: string, password: string): Promise<void> {
     this.isLoading.set(true);
     this.authError.set(null);
     const result = await this.firebaseService.signUp(email, password, username);
      if (result.error) {
        this.authError.set(result.error);
      } else if (result.user) {
         // --- JWT Handling for Backend ---
         // 1. Get the Firebase ID token after successful registration/login
         const firebaseIdToken = await this.firebaseService.getIdToken();
         console.log('Firebase ID Token:', firebaseIdToken);

         // 2. Send this token to your backend to exchange it for your own app's JWT
         // EXAMPLE:
         // const backendResponse = await fetch('https://your-api.com/auth/firebase-signin', {
         //   method: 'POST',
         //   headers: { 'Authorization': `Bearer ${firebaseIdToken}` }
         // });
         // const { appToken } = await backendResponse.json();

         // 3. Securely store your app's token. For a web app, the backend should
         // set a secure, HttpOnly cookie. For this demo, we'll log it.
         // localStorage.setItem('myAppToken', appToken);
         console.log("JWT would be sent to backend here.");
      }
      this.isLoading.set(false);
  }

  async logout(): Promise<void> {
    await this.firebaseService.signOut();
    this.currentUser.set(null);
    this.profilePictureUrl.set(null);
  }
  
  updateProfilePicture(dataUrl: string) {
    const user = this.currentUser();
    if (user) {
      // In a real app, you would upload this to Firebase Storage and save the URL.
      // For this demo, we use localStorage.
      localStorage.setItem(`profilePic_${user.uid}`, dataUrl);
      this.profilePictureUrl.set(dataUrl);
    }
  }

  // No longer needed from old system
  checkAuthStatus() {
    // This is now handled automatically by the authState$ subscription
  }
}