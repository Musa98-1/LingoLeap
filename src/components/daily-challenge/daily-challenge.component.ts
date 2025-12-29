import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';
import { ProgressService } from '../../services/progress.service';

interface Challenge {
  type: 'translate-en' | 'translate-uz';
  question: string;
  answer: string;
}

@Component({
  selector: 'app-daily-challenge',
  templateUrl: './daily-challenge.component.html',
  imports: [FormsModule]
})
export class DailyChallengeComponent {
  languageService = inject(LanguageService);
  progressService = inject(ProgressService);
  
  // Mock logic to get a consistent challenge for the day
  private challenges: Challenge[] = [
    { type: 'translate-en', question: 'Mening ismim Alex.', answer: 'My name is Alex' },
    { type: 'translate-uz', question: 'I am learning English.', answer: 'Men ingliz tilini o\'rganayapman' },
    { type: 'translate-en', question: 'Bu qanday rang?', answer: 'What color is this?' },
    { type: 'translate-uz', question: 'The weather is nice today.', answer: 'Bugun havo yaxshi' },
  ];
  
  currentChallenge = signal<Challenge>(this.challenges[new Date().getDate() % this.challenges.length]);
  userInput = signal('');
  isAnswered = signal(false);
  isCorrect = signal(false);
  isCompleted = signal(false);

  constructor() {
    // Check if challenge was already completed today
    const lastCompletion = localStorage.getItem('dailyChallengeCompleted');
    if (lastCompletion && lastCompletion === new Date().toDateString()) {
      this.isCompleted.set(true);
    }
  }

  checkAnswer() {
    if (this.isAnswered()) return;
    
    const userAnswer = this.userInput().trim().toLowerCase().replace(/[.!?]/g, '');
    const correctAnswer = this.currentChallenge().answer.toLowerCase().replace(/[.!?]/g, '');
    
    this.isAnswered.set(true);
    if (userAnswer === correctAnswer) {
      this.isCorrect.set(true);
      this.isCompleted.set(true);
      localStorage.setItem('dailyChallengeCompleted', new Date().toDateString());
      this.progressService.addXp(100);
    } else {
      this.isCorrect.set(false);
    }
  }

  resetForTryAgain() {
    this.isAnswered.set(false);
    this.isCorrect.set(false);
    this.userInput.set('');
  }
}
