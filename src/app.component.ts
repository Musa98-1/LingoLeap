
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ThemeService } from './services/theme.service';
import { LanguageService } from './services/language.service';
import { AuthService } from './services/auth.service';
import { SplashComponent } from './components/splash/splash.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, SplashComponent]
})
export class AppComponent {
  themeService = inject(ThemeService);
  languageService = inject(LanguageService);
  authService = inject(AuthService);
  
  isLoading = signal(true);

  constructor() {
    this.themeService.initializeTheme();
    this.languageService.initializeLanguage();
    this.authService.checkAuthStatus();
    
    setTimeout(() => {
      this.isLoading.set(false);
    }, 2500);
  }
}