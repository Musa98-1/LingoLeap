import { Injectable, signal, effect, inject } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class ProgressService {
  private authService = inject(AuthService);
  userXp = signal<number>(0);
  lessonsCompleted = signal<Set<string>>(new Set());
  quizzesTaken = signal<number>(0);

  constructor() {
    effect(() => {
      const currentUser = this.authService.currentUser();
      if (currentUser) {
        // Load stats for the logged-in user
        const savedXp = localStorage.getItem(`userXp_${currentUser.uid}`);
        this.userXp.set(Number(savedXp) || 0);

        const savedLessons = localStorage.getItem(`lessonsCompleted_${currentUser.uid}`);
        this.lessonsCompleted.set(savedLessons ? new Set(JSON.parse(savedLessons)) : new Set());

        const savedQuizzes = localStorage.getItem(`quizzesTaken_${currentUser.uid}`);
        this.quizzesTaken.set(Number(savedQuizzes) || 0);

      } else {
        // Reset stats when logged out
        this.userXp.set(0);
        this.lessonsCompleted.set(new Set());
        this.quizzesTaken.set(0);
      }
    });
  }

  addXp(points: number) {
    const currentUser = this.authService.currentUser();
    if (points > 0 && currentUser) {
        const newXp = this.userXp() + points;
        this.userXp.set(newXp);
        localStorage.setItem(`userXp_${currentUser.uid}`, newXp.toString());
    }
  }

  completeLesson(lessonTopicId: string) {
    const currentUser = this.authService.currentUser();
    if (!currentUser) return;
    
    this.lessonsCompleted.update(lessons => {
        const newSet = new Set(lessons);
        newSet.add(lessonTopicId);
        return newSet;
    });
    localStorage.setItem(`lessonsCompleted_${currentUser.uid}`, JSON.stringify(Array.from(this.lessonsCompleted())));
  }

  startQuiz() {
    const currentUser = this.authService.currentUser();
    if (!currentUser) return;

    this.quizzesTaken.update(count => count + 1);
    localStorage.setItem(`quizzesTaken_${currentUser.uid}`, this.quizzesTaken().toString());
  }
}