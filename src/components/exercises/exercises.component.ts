import { Component, ChangeDetectionStrategy, signal, computed, inject, OnDestroy } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ProgressService } from '../../services/progress.service';

interface MultipleChoice {
  question: string;
  options: string[];
  answer: string;
  explanation?: string;
}

interface TrueFalse {
  statement: string;
  answer: boolean;
  explanation?: string;
}

interface Exercise {
  id: string;
  type: 'multiple-choice' | 'true-false';
  nameKey: string;
  icon: string;
  color: string;
  data: any[];
}


@Component({
  selector: 'app-exercises',
  templateUrl: './exercises.component.html',
})
export class ExercisesComponent implements OnDestroy {
  languageService = inject(LanguageService);
  progressService = inject(ProgressService);
  
  selectedExercise = signal<Exercise | null>(null);

  exercises: Exercise[] = [
    {
      id: 'mc', type: 'multiple-choice', nameKey: 'exerciseMC', icon: 'fa-list-check', color: 'bg-gradient-to-br from-primary-500 to-violet-500',
      data: [
        // Prepositions
        { question: 'The book is ___ the table.', options: ['on', 'at', 'in'], answer: 'on', explanation: 'Use "on" to indicate that something is physically in contact with and supported by a surface.' },
        { question: 'He is waiting ___ the bus stop.', options: ['at', 'on', 'in'], answer: 'at', explanation: 'Use "at" to refer to a specific point or location.' },
        { question: 'I will see you ___ Monday.', options: ['on', 'in', 'at'], answer: 'on', explanation: 'Use "on" with specific days of the week.' },
        { question: 'My birthday is ___ June.', options: ['in', 'on', 'at'], answer: 'in', explanation: 'Use "in" for months, years, and seasons.' },
        { question: 'She is hiding ___ the door.', options: ['behind', 'next', 'on'], answer: 'behind' },
        { question: 'I am not interested ___ sports.', options: ['in', 'about', 'for'], answer: 'in' },

        // Verbs (Tenses & Forms)
        { question: 'She ___ to school every day.', options: ['go', 'goes', 'going'], answer: 'goes', explanation: 'For third-person singular subjects (he, she, it) in the Present Simple tense, we add -s or -es to the verb.' },
        { question: 'They ___ happy.', options: ['is', 'are', 'am'], answer: 'are', explanation: '"They" is a plural subject, so it requires the plural verb "are".' },
        { question: 'I ___ watching a movie right now.', options: ['am', 'is', 'are'], answer: 'am', explanation: 'For the subject "I" in the Present Continuous tense, we use "am".' },
        { question: 'He ___ his homework yesterday.', options: ['finished', 'finish', 'finishes'], answer: 'finished' },
        { question: 'Listen! The baby ___.', options: ['is crying', 'cries', 'cried'], answer: 'is crying' },
        { question: 'What ___ you do last weekend?', options: ['did', 'do', 'does'], answer: 'did' },
        { question: 'I have never ___ to Japan.', options: ['been', 'went', 'go'], answer: 'been' },

        // Nouns & Articles
        { question: 'I have ___ apple.', options: ['a', 'an', 'the'], answer: 'an', explanation: 'Use "an" before words that start with a vowel sound (a, e, i, o, u).' },
        { question: 'There are many ___ on the tree.', options: ['leafs', 'leaves', 'leaf'], answer: 'leaves' },
        { question: 'Can you see ___ moon?', options: ['a', 'an', 'the'], answer: 'the' },
        { question: 'He is ___ honest man.', options: ['a', 'an', 'the'], answer: 'an', explanation: 'Use "an" because "honest" starts with a vowel sound (the "h" is silent).' },
        
        // Adjectives & Adverbs
        { question: 'An elephant is a ___ animal.', options: ['small', 'big', 'fast'], answer: 'big' },
        { question: 'This car is ___ than that one.', options: ['more expensive', 'expensiver', 'most expensive'], answer: 'more expensive', explanation: 'For longer adjectives (more than two syllables), we use "more" to form the comparative.' },
        { question: 'He runs very ___.', options: ['quick', 'quickly', 'quicker'], answer: 'quickly' },
        { question: 'This is the ___ day of my life.', options: ['goodest', 'better', 'best'], answer: 'best' },
        
        // Pronouns
        { question: '___ is my friend, John.', options: ['He', 'His', 'Him'], answer: 'He' },
        { question: 'Please give the book to ___.', options: ['they', 'their', 'them'], answer: 'them' },
        { question: 'That blue car is ___.', options: ['my', 'mine', 'me'], answer: 'mine' },

        // Conjunctions & Question Words
        { question: '___ is your favorite color?', options: ['What', 'Who', 'Where'], answer: 'What' },
        { question: 'I want to go, ___ I am too tired.', options: ['but', 'so', 'and'], answer: 'but' },
        { question: 'She was late ___ she missed the bus.', options: ['because', 'so', 'and'], answer: 'because' },
      ]
    },
    {
      id: 'tf', type: 'true-false', nameKey: 'exerciseTF', icon: 'fa-check-double', color: 'bg-gradient-to-br from-rose-500 to-pink-500',
      data: [
        { statement: 'A dog has four legs.', answer: true },
        { statement: 'Fish can fly.', answer: false, explanation: 'Fish live in water and swim; they cannot fly. Birds can fly.' },
        { statement: 'The sun is cold.', answer: false, explanation: 'The sun is a star and is extremely hot.' },
        { statement: '"Apple" starts with the letter A.', answer: true },
        { statement: 'The opposite of "hot" is "cold".', answer: true },
        { statement: 'There are 8 days in a week.', answer: false, explanation: 'There are only 7 days in a week: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.' },
        { statement: 'Water is wet.', answer: true },
        { statement: 'February always has 28 days.', answer: false, explanation: 'February has 29 days in a leap year, which happens every four years.' },
        { statement: 'A triangle has three sides.', answer: true },
        { statement: 'Spiders have ten legs.', answer: false, explanation: 'Spiders are arachnids and they have eight legs.' },
        { statement: 'The verb "to be" in the present for "he" is "are".', answer: false, explanation: 'The correct form is "He is". We use "are" for "you", "we", and "they".' },
        { statement: 'A car is faster than a bicycle.', answer: true },
        { statement: 'Winter comes directly after summer.', answer: false, explanation: 'Autumn (or Fall) comes between summer and winter.' },
        { statement: 'An elephant is smaller than a mouse.', answer: false },
        { statement: 'To make a noun plural, you always add "-s".', answer: false, explanation: 'There are many irregular plurals, like "child" -> "children" or "leaf" -> "leaves".' },
        { statement: '"Happy" is an adjective.', answer: true },
        { statement: 'The color of the sky is usually green.', answer: false },
        { statement: 'A year has 12 months.', answer: true },
        { statement: 'A square has five corners.', answer: false },
        { statement: 'You use your ears to see.', answer: false },
        { statement: 'The capital of France is Paris.', answer: true },
        { statement: 'Penguins live in the Arctic.', answer: false },
        { statement: 'The word "run" is a verb.', answer: true },
        { statement: 'Plants need sunlight to grow.', answer: true },
        { statement: 'The moon is made of cheese.', answer: false },
      ]
    }
  ];

  // State for Multiple Choice quiz
  mc_questions: MultipleChoice[] = [];
  mc_currentQuestionIndex = signal(0);
  mc_selectedAnswer = signal<string | null>(null);
  mc_isAnswered = signal(false);
  mc_feedback = signal<{ correct: boolean, text: string } | null>(null);
  mc_timer = signal(30);
  mc_timerInterval: any = null;
  mc_currentQuestion = computed(() => this.mc_questions[this.mc_currentQuestionIndex()]);
  
  // State for True/False quiz
  tf_statements: TrueFalse[] = [];
  tf_currentQuestionIndex = signal(0);
  tf_feedback = signal<{ correct: boolean, text: string } | null>(null);
  tf_timer = signal(30);
  tf_timerInterval: any = null;
  tf_isAnswered = signal(false);
  tf_selectedAnswer = signal<boolean | null>(null);
  tf_currentStatement = computed(() => this.tf_statements[this.tf_currentQuestionIndex()]);

  ngOnDestroy() {
    this.mc_stopTimer();
    this.tf_stopTimer();
  }

  private shuffleArray(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  selectExercise(exercise: Exercise) {
    this.selectedExercise.set(exercise);
    this.progressService.startQuiz();
    if (exercise.type === 'multiple-choice') {
      this.mc_initGame();
    } else if (exercise.type === 'true-false') {
      this.tf_initGame();
    }
  }
  
  goBack() {
    this.selectedExercise.set(null);
    this.mc_stopTimer();
    this.tf_stopTimer();
  }

  // --- Multiple Choice Methods ---
  mc_initGame() {
    this.mc_questions = this.shuffleArray([...this.selectedExercise()!.data]);
    this.mc_currentQuestionIndex.set(0);
    this.mc_startNextQuestion();
  }
  
  mc_startNextQuestion() {
    this.mc_isAnswered.set(false);
    this.mc_selectedAnswer.set(null);
    this.mc_feedback.set(null);
    this.mc_timer.set(30);
    this.mc_startTimer();
  }

  mc_goToNextQuestion() {
    let nextIndex = this.mc_currentQuestionIndex() + 1;
    if (nextIndex >= this.mc_questions.length) {
        this.mc_questions = this.shuffleArray(this.mc_questions);
        nextIndex = 0;
    }
    this.mc_currentQuestionIndex.set(nextIndex);
    this.mc_startNextQuestion();
  }

  mc_startTimer() {
    this.mc_stopTimer();
    this.mc_timerInterval = setInterval(() => {
      this.mc_timer.update(t => t - 1);
      if (this.mc_timer() <= 0) {
        this.mc_handleTimeUp();
      }
    }, 1000);
  }

  mc_stopTimer() {
    clearInterval(this.mc_timerInterval);
  }

  mc_handleTimeUp() {
    this.mc_stopTimer();
    this.mc_isAnswered.set(true);
    this.mc_selectedAnswer.set(null);
    this.mc_feedback.set({ correct: false, text: `Time's up! The correct answer was "${this.mc_currentQuestion().answer}".`});
    setTimeout(() => {
        this.mc_goToNextQuestion();
    }, 5000);
  }

  mc_selectAnswer(option: string) {
    if (this.mc_isAnswered()) return;
    
    this.mc_stopTimer();
    this.mc_selectedAnswer.set(option);
    this.mc_isAnswered.set(true);

    if (option === this.mc_currentQuestion().answer) {
      this.mc_feedback.set({ correct: true, text: this.languageService.get('feedbackCorrect')() });
      setTimeout(() => {
          this.mc_goToNextQuestion();
      }, 2000);
    } else {
      const explanation = this.mc_currentQuestion().explanation || `The correct answer is "${this.mc_currentQuestion().answer}".`;
      this.mc_feedback.set({ correct: false, text: explanation });
       setTimeout(() => {
        this.mc_goToNextQuestion();
      }, 5000);
    }
  }
  
  mc_getButtonClass(option: string): string {
    if (!this.mc_isAnswered()) return 'bg-slate-100 dark:bg-slate-700 hover:bg-primary-100 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 hover:border-primary-500';
    const isCorrect = option === this.mc_currentQuestion().answer;
    const isSelected = option === this.mc_selectedAnswer();
    if (isCorrect) return 'bg-green-100 dark:bg-green-900/40 border-2 border-green-500 text-green-700 dark:text-green-300 font-semibold';
    if (isSelected && !isCorrect) return 'bg-red-100 dark:bg-red-900/40 border-2 border-red-500 text-red-700 dark:text-red-300 font-semibold animate-shake';
    return 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed opacity-60 border border-slate-200 dark:border-slate-700';
  }
  
  // --- True/False Methods ---
  tf_initGame() {
    this.tf_statements = this.shuffleArray([...this.selectedExercise()!.data]);
    this.tf_currentQuestionIndex.set(0);
    this.tf_startNextQuestion();
  }

  tf_startNextQuestion() {
    this.tf_isAnswered.set(false);
    this.tf_selectedAnswer.set(null);
    this.tf_feedback.set(null);
    this.tf_timer.set(30);
    this.tf_startTimer();
  }
  
  tf_goToNextQuestion() {
    let nextIndex = this.tf_currentQuestionIndex() + 1;
    if (nextIndex >= this.tf_statements.length) {
        this.tf_statements = this.shuffleArray(this.tf_statements);
        nextIndex = 0;
    }
    this.tf_currentQuestionIndex.set(nextIndex);
    this.tf_startNextQuestion();
  }

  tf_startTimer() {
    this.tf_stopTimer();
    this.tf_timerInterval = setInterval(() => {
      this.tf_timer.update(t => t - 1);
      if (this.tf_timer() <= 0) {
        this.tf_handleTimeUp();
      }
    }, 1000);
  }

  tf_stopTimer() {
    clearInterval(this.tf_timerInterval);
  }

  tf_handleTimeUp() {
    this.tf_stopTimer();
    this.tf_isAnswered.set(true);
    this.tf_selectedAnswer.set(null);
    const correctAnswer = this.tf_currentStatement().answer ? 'True' : 'False';
    this.tf_feedback.set({ correct: false, text: `Time's up! The correct answer was "${correctAnswer}".`});
    setTimeout(() => {
        this.tf_goToNextQuestion();
    }, 5000);
  }

  tf_selectAnswer(answer: boolean) {
    if (this.tf_isAnswered()) return;

    this.tf_stopTimer();
    this.tf_isAnswered.set(true);
    this.tf_selectedAnswer.set(answer);

    if (answer === this.tf_currentStatement().answer) {
      this.tf_feedback.set({ correct: true, text: this.languageService.get('feedbackCorrect')() });
      setTimeout(() => {
          this.tf_goToNextQuestion();
      }, 2000);
    } else {
      const correctAnswer = this.tf_currentStatement().answer ? 'True' : 'False';
      const explanation = this.tf_currentStatement().explanation || `The correct answer is "${correctAnswer}".`;
      this.tf_feedback.set({ correct: false, text: explanation });
      setTimeout(() => {
        this.tf_goToNextQuestion();
      }, 5000);
    }
  }
  
  tf_getButtonClass(option: boolean): string {
    if (!this.tf_isAnswered()) return 'bg-slate-100 dark:bg-slate-700 hover:bg-primary-100 dark:hover:bg-slate-600 border-2 border-transparent hover:border-primary-400';
    const isCorrect = option === this.tf_currentStatement().answer;
    const isSelected = option === this.tf_selectedAnswer();
    if (isCorrect) return 'bg-green-100 dark:bg-green-900/40 border-2 border-green-500 text-green-700 dark:text-green-300 font-bold';
    if (isSelected && !isCorrect) return 'bg-red-100 dark:bg-red-900/40 border-2 border-red-500 text-red-700 dark:text-red-300 font-bold animate-shake';
    return 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed opacity-60 border-2 border-transparent';
  }
}