import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [RouterLink, NgOptimizedImage]
})
export class HomeComponent {
  languageService = inject(LanguageService);
  
  features = [
    { 
      icon: 'fa-book-open', 
      titleKey: 'feature1Title', 
      descriptionKey: 'feature1Desc',
      color: 'text-secondary-500 bg-secondary-100 dark:bg-secondary-900/50'
    },
    { 
      icon: 'fa-puzzle-piece', 
      titleKey: 'feature2Title', 
      descriptionKey: 'feature2Desc',
      color: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/50'
    },
    { 
      icon: 'fa-gamepad', 
      titleKey: 'feature3Title', 
      descriptionKey: 'feature3Desc',
      color: 'text-pink-500 bg-pink-100 dark:bg-pink-900/50'
    }
  ];
}