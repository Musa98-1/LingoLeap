import { Component, ChangeDetectionStrategy, signal, computed, inject, effect } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ProgressService } from '../../services/progress.service';

interface GameSentence {
  sentence: string;
  scrambled: string[];
  translation: string;
}

interface WordJumblePuzzle {
  scrambled: string[];
  answer: string;
  hint: string;
}

interface WordPair {
  en: string;
  uz: string;
}

type GridWord = {
  id: number;
  text: string;
  lang: 'en' | 'uz';
  matchKey: string;
  state: 'visible' | 'selected' | 'matched' | 'incorrect';
};

@Component({
  selector: 'app-games',
  templateUrl: './games.component.html',
})
export class GamesComponent {
  languageService = inject(LanguageService);
  progressService = inject(ProgressService);
  selectedGame = signal<'unscramble' | 'word-circle' | 'word-match' | null>(null);

  games = [
    { id: 'unscramble', nameKey: 'gameSU', icon: 'fa-arrow-down-a-z', color: 'bg-gradient-to-br from-pink-500 to-rose-500' },
    { id: 'word-circle', nameKey: 'gameWC', icon: 'fa-bullseye', color: 'bg-gradient-to-br from-cyan-500 to-sky-500' },
    { id: 'word-match', nameKey: 'gameWM', icon: 'fa-table-cells', color: 'bg-gradient-to-br from-orange-500 to-amber-500' },
  ];

  // Game 1: Sentence Unscramble
  sentences: GameSentence[] = [
    { sentence: 'The cat sits on the mat', scrambled: ['mat', 'the', 'sits', 'cat', 'The', 'on'], translation: 'Mushuk gilamda o\'tiribdi' },
    { sentence: 'I love to learn English', scrambled: ['English', 'to', 'love', 'learn', 'I'], translation: 'Men ingliz tilini o\'rganishni yaxshi ko\'raman' },
    { sentence: 'She reads a book every day', scrambled: ['day', 'a', 'every', 'reads', 'She', 'book'], translation: 'U har kuni kitob o\'qiydi' },
    { sentence: 'What time is it?', scrambled: ['it?', 'is', 'time', 'What'], translation: 'Soat nechi?' },
    { sentence: 'He is my best friend.', scrambled: ['friend.', 'best', 'my', 'is', 'He'], translation: 'U mening eng yaxshi do\'stim.' },
    { sentence: 'They are playing in the park.', scrambled: ['park.', 'the', 'in', 'playing', 'are', 'They'], translation: 'Ular parkda o\'ynashyapti.' },
    { sentence: 'Can you help me please?', scrambled: ['please?', 'me', 'help', 'you', 'Can'], translation: 'Iltimos, menga yordam bera olasizmi?' },
    { sentence: 'The sky is blue.', scrambled: ['blue.', 'is', 'sky', 'The'], translation: 'Osmon moviy.' },
    { sentence: 'I drink coffee every morning.', scrambled: ['morning.', 'every', 'coffee', 'drink', 'I'], translation: 'Men har kuni ertalab kofe ichaman.' },
    { sentence: 'My favorite color is green.', scrambled: ['green.', 'is', 'color', 'favorite', 'My'], translation: 'Mening sevimli rangim yashil.' },
    { sentence: 'We are going to the cinema.', scrambled: ['cinema.', 'the', 'to', 'going', 'are', 'We'], translation: 'Biz kinoga ketyapmiz.' },
    { sentence: 'This is a very big house.', scrambled: ['house.', 'big', 'very', 'a', 'is', 'This'], translation: 'Bu juda katta uy.' },
    { sentence: 'She wants to buy a new car.', scrambled: ['car.', 'new', 'a', 'buy', 'to', 'wants', 'She'], translation: 'U yangi mashina sotib olmoqchi.' },
    { sentence: 'Where are you from?', scrambled: ['from?', 'you', 'are', 'Where'], translation: 'Siz qayerdansiz?' },
    { sentence: 'I have two brothers and one sister.', scrambled: ['sister.', 'one', 'and', 'brothers', 'two', 'have', 'I'], translation: 'Mening ikkita akam va bitta opam bor.' }
  ];
  su_currentGameIndex = signal(0);
  su_userSentence = signal<string[]>([]);
  su_feedbackMessageKey = signal('');
  su_isCorrect = signal(false);
  su_isIncorrect = signal(false);
  su_currentSentence = computed(() => this.sentences[this.su_currentGameIndex()]);
  su_availableWords = computed(() => {
    const userWords = this.su_userSentence();
    const allWords = this.su_currentSentence().scrambled;
    const available = [...allWords];
    userWords.forEach(uw => {
        const index = available.findIndex(aw => aw === uw);
        if (index > -1) available.splice(index, 1);
    });
    return available;
  });

  // Game 2: Word Jumble
  wordJumblePuzzles: WordJumblePuzzle[] = [
    { scrambled: ['L', 'P', 'P', 'A', 'E'], answer: 'APPLE', hint: 'Olma' },
    { scrambled: ['R', 'A', 'T', 'W', 'E'], answer: 'WATER', hint: 'Suv' },
    { scrambled: ['B', 'A', 'E', 'R', 'D'], answer: 'BREAD', hint: 'Non' },
    { scrambled: ['S', 'O', 'H', 'U', 'E'], answer: 'HOUSE', hint: 'Uy' },
    { scrambled: ['H', 'C', 'A', 'I', 'R'], answer: 'CHAIR', hint: 'Stul' },
    { scrambled: ['E', 'L', 'B', 'A', 'T'], answer: 'TABLE', hint: 'Stol' },
    { scrambled: ['M', 'O', 'N', 'E', 'Y'], answer: 'MONEY', hint: 'Pul' },
    { scrambled: ['W', 'O', 'R', 'L', 'D'], answer: 'WORLD', hint: 'Dunyo' },
  ];
  wc_currentPuzzle = signal<WordJumblePuzzle>(this.wordJumblePuzzles[0]);
  wc_currentInput = signal<string>('');
  wc_availableLetters = signal<string[]>([]);
  wc_feedback = signal('');
  wc_isSolved = signal(false);
  wc_isIncorrect = signal(false);
  wc_currentShape = signal<'square' | 'circle' | 'triangle'>('square');

  // Game 3: Word Match Grid
  wordMatchData: WordPair[] = [
    { en: 'Book', uz: 'Kitob' }, { en: 'Water', uz: 'Suv' },
    { en: 'Sun', uz: 'Quyosh' }, { en: 'House', uz: 'Uy' },
    { en: 'Tree', uz: 'Daraxt' }, { en: 'Car', uz: 'Mashina' },
    { en: 'Apple', uz: 'Olma' }, { en: 'Bread', uz: 'Non' },
    { en: 'Dog', uz: 'Kuchuk' }, { en: 'Cat', uz: 'Mushuk' },
    { en: 'Mother', uz: 'Ona' }, { en: 'Father', uz: 'Ota' },
    { en: 'Teacher', uz: 'O\'qituvchi' }, { en: 'Doctor', uz: 'Shifokor' },
    { en: 'Red', uz: 'Qizil' }, { en: 'Blue', uz: 'Ko\'k' },
    { en: 'Green', uz: 'Yashil' }, { en: 'School', uz: 'Maktab' },
  ];
  wm_gridWords = signal<GridWord[]>([]);
  wm_selectedWord = signal<GridWord | null>(null);
  wm_isGameWon = computed(() => this.wm_gridWords().length > 0 && this.wm_gridWords().every(w => w.state === 'matched'));
  wm_preventClick = signal(false);
  
  // General controls
  selectGame(gameId: 'unscramble' | 'word-circle' | 'word-match') {
    this.selectedGame.set(gameId);
    if (gameId === 'unscramble') this.initSentenceUnscramble();
    if (gameId === 'word-match') this.initWordMatch();
    if (gameId === 'word-circle') this.initWordCircle();
  }

  goBack() { 
    this.selectedGame.set(null); 
  }

  // Sentence Unscramble Methods
  initSentenceUnscramble() {
    this.shuffleArray(this.sentences);
    this.su_currentGameIndex.set(0);
    this.su_resetGame();
  }
  su_addWord(word: string) { if (!this.su_isCorrect()) this.su_userSentence.update(s => [...s, word]); }
  su_removeWord(index: number) { if (!this.su_isCorrect()) this.su_userSentence.update(s => { const n = [...s]; n.splice(index, 1); return n; }); }
  su_checkSentence() {
    if (this.su_userSentence().join(' ') === this.su_currentSentence().sentence) {
      this.su_isCorrect.set(true); 
      this.su_feedbackMessageKey.set('feedbackCorrect');
    } else {
      this.su_isIncorrect.set(true);
      this.su_feedbackMessageKey.set('feedbackIncorrect');
      setTimeout(() => {
        this.su_isIncorrect.set(false);
        this.su_feedbackMessageKey.set('');
      }, 1500);
    }
  }
  su_nextGame() { this.su_currentGameIndex.update(i => (i + 1) % this.sentences.length); this.su_resetGame(); }
  su_resetGame() { this.su_userSentence.set([]); this.su_feedbackMessageKey.set(''); this.su_isCorrect.set(false); }

  // Word Jumble Methods
  initWordCircle() { 
    this.wc_loadNewPuzzle();
  }

  wc_loadNewPuzzle() {
    this.wc_isSolved.set(false);
    const randomIndex = Math.floor(Math.random() * this.wordJumblePuzzles.length);
    const newPuzzle = this.wordJumblePuzzles[randomIndex];
    this.wc_currentPuzzle.set(newPuzzle);
    this.wc_availableLetters.set(this.shuffleArray([...newPuzzle.scrambled]));
    this.wc_currentInput.set('');
    this.wc_feedback.set('');
    this.wc_changeShape();
  }

  wc_changeShape() {
    this.wc_currentShape.update(shape => shape === 'square' ? 'circle' : 'square');
  }

  wc_shuffleLetters() { this.wc_availableLetters.update(letters => this.shuffleArray([...letters])); }
  wc_addLetter(letter: string, index: number) {
    if (this.wc_isSolved()) return;
    this.wc_availableLetters.update(l => { l.splice(index, 1); return l; });
    this.wc_currentInput.update(val => val + letter);
  }
  wc_removeLastLetter() {
    if (this.wc_isSolved() || this.wc_currentInput().length === 0) return;
    const lastChar = this.wc_currentInput().slice(-1);
    this.wc_currentInput.update(val => val.slice(0, -1));
    this.wc_availableLetters.update(letters => [...letters, lastChar]);
  }
  wc_submitWord() {
    if (this.wc_isSolved()) return;
    if (this.wc_currentInput().toUpperCase() === this.wc_currentPuzzle().answer.toUpperCase()) {
      this.wc_feedback.set('Correct!');
      this.wc_isSolved.set(true);
      setTimeout(() => this.wc_loadNewPuzzle(), 2000);
    } else {
      this.wc_isIncorrect.set(true);
      this.wc_feedback.set('Incorrect, try again!');
      setTimeout(() => {
        this.wc_isIncorrect.set(false);
        this.wc_feedback.set('');
      }, 1500);
    }
  }
  wc_getHint() { this.wc_feedback.set(this.wc_feedback() === this.wc_currentPuzzle().hint ? '' : this.wc_currentPuzzle().hint); }

  // Word Match Methods
  initWordMatch() {
    const pairs = this.shuffleArray([...this.wordMatchData]).slice(0, 8); // 8 pairs = 16 cells
    const words: GridWord[] = [];
    let idCounter = 1;
    pairs.forEach(pair => {
      const matchKey = pair.en.toLowerCase();
      words.push({ id: idCounter++, text: pair.en, lang: 'en', matchKey, state: 'visible' });
      words.push({ id: idCounter++, text: pair.uz, lang: 'uz', matchKey, state: 'visible' });
    });
    this.wm_gridWords.set(this.shuffleArray(words));
    this.wm_selectedWord.set(null);
    this.wm_preventClick.set(false);
  }

  wm_selectWord(clickedWord: GridWord) {
    if (this.wm_preventClick() || clickedWord.state !== 'visible') return;

    const selected = this.wm_selectedWord();
    if (!selected) {
      this.wm_selectedWord.set(clickedWord);
      this.wm_gridWords.update(w => w.map(wd => wd.id === clickedWord.id ? { ...wd, state: 'selected' } : wd));
    } else {
      this.wm_preventClick.set(true);
      if (selected.id === clickedWord.id) {
         this.wm_gridWords.update(w => w.map(wd => wd.id === clickedWord.id ? { ...wd, state: 'visible' } : wd));
         this.wm_selectedWord.set(null);
         this.wm_preventClick.set(false);
         return;
      }

      if (selected.matchKey === clickedWord.matchKey) {
        this.wm_gridWords.update(w => w.map(wd => (wd.id === selected.id || wd.id === clickedWord.id) ? { ...wd, state: 'matched' } : wd));
        this.wm_selectedWord.set(null);
        this.wm_preventClick.set(false);
      } else {
        this.wm_gridWords.update(w => w.map(wd => (wd.id === selected.id || wd.id === clickedWord.id) ? { ...wd, state: 'incorrect' } : wd));
        setTimeout(() => {
          this.wm_gridWords.update(w => w.map(wd => (wd.state === 'incorrect') ? { ...wd, state: 'visible' } : wd));
          this.wm_selectedWord.set(null);
          this.wm_preventClick.set(false);
        }, 1000);
      }
    }
  }

  shuffleArray(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
}