import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  imports: [FormsModule]
})
export class AuthComponent {
  authService = inject(AuthService);
  languageService = inject(LanguageService);

  isLoginView = signal(true);
  username = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  passwordVisible = signal(false);

  // Directly use signals from the service for reactive UI updates
  isLoading = this.authService.isLoading;
  authError = this.authService.authError;

  toggleView() {
    this.isLoginView.update(v => !v);
    this.authService.authError.set(null); // Clear error on view switch
    this.username.set('');
    this.email.set('');
    this.password.set('');
    this.confirmPassword.set('');
  }
  
  togglePasswordVisibility() {
    this.passwordVisible.update(v => !v);
  }

  async onSubmit() {
    // Reset previous errors
    this.authService.authError.set(null);
    
    if (this.isLoginView()) {
      await this.authService.login(this.email(), this.password());
    } else {
      if (this.password() !== this.confirmPassword()) {
        this.authService.authError.set('authErrorMatch');
        return;
      }
      await this.authService.register(this.username(), this.email(), this.password());
    }
  }
}