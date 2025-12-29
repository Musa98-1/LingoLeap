
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  languageService = inject(LanguageService);
  formSubmitted = signal(false);

  submitForm(event: Event) {
    event.preventDefault();
    this.formSubmitted.set(true);
  }
}
