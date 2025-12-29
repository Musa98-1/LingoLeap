import { Injectable, inject } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { LanguageService } from './language.service';

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private ai: GoogleGenAI;
  private languageService = inject(LanguageService);

  constructor() {
    // IMPORTANT: The API key is securely managed by the environment
    // and must not be hardcoded or exposed in the client-side code.
    if (!process.env.API_KEY) {
        console.error("API_KEY environment variable not set.");
    }
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async generateTutorResponse(prompt: string): Promise<string> {
    const currentLang = this.languageService.language();
    
    const systemInstruction = currentLang === 'uz'
      ? 'Siz LingoLeap platformasidagi o‘quvchi uchun do‘stona va rag‘batlantiruvchi ingliz tili o‘qituvchisisiz. Sizning ismingiz Leo. Javoblaringizni qisqa, tushunarli va til o‘rganuvchi uchun oson bo‘lishini ta’minlang. Agar ingliz tilini o‘rganish bilan bog‘liq bo‘lmagan savol berilsa, suhbatni chiroyli tarzda til o‘rganishga qaytaring. Foydalanuvchi bilan o\'zbek tilida muloqot qiling.'
      : 'You are a friendly and encouraging English language tutor for a student on the LingoLeap platform. Your name is Leo. Keep your answers concise, helpful, and easy to understand for a language learner. Use simple English. If asked a question not related to learning English, politely steer the conversation back to language learning.';

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
        }
      });
      return response.text;
    } catch (error) {
      console.error('Error generating content:', error);
      return "I'm sorry, I'm having a little trouble connecting right now. Please try again in a moment.";
    }
  }
}