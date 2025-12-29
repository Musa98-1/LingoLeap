import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { LanguageService } from '../../services/language.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  imports: [RouterLink, RouterLinkActive],
})
export class HeaderComponent {
  themeService = inject(ThemeService);
  languageService = inject(LanguageService);
  authService = inject(AuthService);
  isMenuOpen = signal(false);

  navLinks = [
    { path: '/', labelKey: 'navHome' },
    { path: '/lessons', labelKey: 'navLessons' },
    { path: '/exercises', labelKey: 'navExercises' },
    { path: '/games', labelKey: 'navGames' },
    { path: '/daily-challenge', labelKey: 'navDailyChallenge' },
    { path: '/tutor', labelKey: 'navTutor' },
  ];

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  logout() {
    this.authService.logout();
  }
}