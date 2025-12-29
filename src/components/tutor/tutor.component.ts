import { Component, ChangeDetectionStrategy, inject, signal, ViewChild, ElementRef, AfterViewChecked, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';
import { GeminiService } from '../../services/gemini.service';

interface Message {
  author: 'user' | 'tutor';
  text: string;
}

@Component({
  selector: 'app-tutor',
  templateUrl: './tutor.component.html',
  imports: [FormsModule]
})
export class TutorComponent implements AfterViewChecked {
  languageService = inject(LanguageService);
  geminiService = inject(GeminiService);

  @ViewChild('chatContainer') private chatContainer!: ElementRef;

  private initialMessage = computed(() => ({
    author: 'tutor' as const,
    text: this.languageService.get('tutorInitialMessage')()
  }));
  private conversation = signal<Message[]>([]);
  messages = computed(() => [
    this.initialMessage(),
    ...this.conversation()
  ]);
  
  userInput = signal('');
  isLoading = signal(false);
  
  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  async sendMessage() {
    const userMessage = this.userInput().trim();
    if (userMessage && !this.isLoading()) {
      // Add user message to chat
      this.conversation.update(m => [...m, { author: 'user', text: userMessage }]);
      this.userInput.set('');
      this.isLoading.set(true);

      // Get response from Gemini
      const tutorResponse = await this.geminiService.generateTutorResponse(userMessage);

      // Add tutor response to chat
      this.conversation.update(m => [...m, { author: 'tutor', text: tutorResponse }]);
      this.isLoading.set(false);
    }
  }
  
  private scrollToBottom(): void {
    try {
      this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }
}