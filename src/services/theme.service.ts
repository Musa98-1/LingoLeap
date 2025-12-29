
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  isDark = signal(false);

  initializeTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      this.isDark.set(storedTheme === 'dark');
    } else {
      this.isDark.set(prefersDark);
    }
    this.updateTheme();
  }

  toggleTheme() {
    this.isDark.update(value => !value);
    localStorage.setItem('theme', this.isDark() ? 'dark' : 'light');
    this.updateTheme();
  }

  private updateTheme() {
    if (this.isDark()) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}
