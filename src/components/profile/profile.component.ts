import { Component, ChangeDetectionStrategy, inject, signal, computed, ViewChild, ElementRef } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ProgressService } from '../../services/progress.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
})
export class ProfileComponent {
  languageService = inject(LanguageService);
  progressService = inject(ProgressService);
  authService = inject(AuthService);

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  userName = computed(() => this.authService.currentUser()?.displayName || 'User');
  // Progress bar now reflects progress towards the next 1000 XP, simulating levels.
  progress = computed(() => (this.progressService.userXp() % 1000) / 10);
  
  stats = [
    { key: 'profileStatLessons', value: computed(() => this.progressService.lessonsCompleted().size.toString()), icon: 'fa-book-open', color: 'text-secondary-500', bgColor: 'bg-secondary-100 dark:bg-secondary-900/50' },
    { key: 'profileStatQuizzes', value: computed(() => this.progressService.quizzesTaken().toString()), icon: 'fa-puzzle-piece', color: 'text-yellow-500', bgColor: 'bg-yellow-100 dark:bg-yellow-900/50' },
    { key: 'profileStatAvgScore', value: signal('88%'), icon: 'fa-star', color: 'text-amber-500', bgColor: 'bg-amber-100 dark:bg-amber-900/50' }, // This remains static for now
    { key: 'profileStatXP', value: computed(() => this.progressService.userXp().toLocaleString()), icon: 'fa-trophy', color: 'text-sky-500', bgColor: 'bg-sky-100 dark:bg-sky-900/50' },
  ];

  triggerFileUpload() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        this.authService.updateProfilePicture(result);
      };
      reader.readAsDataURL(file);
    }
  }
}