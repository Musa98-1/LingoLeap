import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ProgressService } from '../../services/progress.service';

export interface AlphabetLetter {
  letter: string;
  pronunciation: string;
  exampleWord: string;
  imageUrl: string;
}

export interface VocabularyWord {
  word: string;
  translation: string;
}

export interface VocabularyCategory {
  nameKey: string;
  color: string;
  words: VocabularyWord[];
}

export interface GrammarLesson {
  titleKey: string;
  explanationKey: string;
  examples: {
    en: string;
    uz: string;
  }[];
}

export interface MurphyLesson {
  unit: number;
  titleKey: string;
  explanationKey: string;
  examples: {
    en: string;
    uz: string;
  }[];
}


@Component({
  selector: 'app-lessons',
  templateUrl: './lessons.component.html',
})
export class LessonsComponent {
  languageService = inject(LanguageService);
  progressService = inject(ProgressService);
  
  selectedTopic = signal<'alphabet' | 'vocabulary' | 'grammar' | 'murphy' | null>(null);

  topics = [
    { id: 'alphabet', nameKey: 'topicAlphabet', icon: 'fa-font', color: 'bg-gradient-to-br from-sky-500 to-blue-500' },
    { id: 'vocabulary', nameKey: 'topicVocabulary', icon: 'fa-book-sparkles', color: 'bg-gradient-to-br from-secondary-500 to-emerald-500' },
    { id: 'grammar', nameKey: 'topicGrammar', icon: 'fa-pen-ruler', color: 'bg-gradient-to-br from-amber-500 to-orange-500' },
    { id: 'murphy', nameKey: 'topicMurphy', icon: 'fa-book-bible', color: 'bg-gradient-to-br from-rose-500 to-red-500' },
  ];

  alphabetData: AlphabetLetter[] = [
    { letter: 'A a', pronunciation: '/eɪ/', exampleWord: 'Apple', imageUrl: 'https://source.unsplash.com/200x200/?apple' },
    { letter: 'B b', pronunciation: '/biː/', exampleWord: 'Ball', imageUrl: 'https://source.unsplash.com/200x200/?ball' },
    { letter: 'C c', pronunciation: '/siː/', exampleWord: 'Cat', imageUrl: 'https://source.unsplash.com/200x200/?cat' },
    { letter: 'D d', pronunciation: '/diː/', exampleWord: 'Dog', imageUrl: 'https://source.unsplash.com/200x200/?dog' },
    { letter: 'E e', pronunciation: '/iː/', exampleWord: 'Elephant', imageUrl: 'https://source.unsplash.com/200x200/?elephant' },
    { letter: 'F f', pronunciation: '/ɛf/', exampleWord: 'Fish', imageUrl: 'https://source.unsplash.com/200x200/?fish' },
  ];

  vocabularyData: VocabularyCategory[] = [
    {
      nameKey: 'vocabGreetings', color: 'border-blue-500', words: [
        { word: 'Hello', translation: 'Salom' },
        { word: 'Goodbye', translation: 'Xayr' },
        { word: 'Please', translation: 'Iltimos' },
        { word: 'Thank you', translation: 'Rahmat' },
        { word: 'Sorry', translation: 'Kechirasiz' },
        { word: 'Yes', translation: 'Ha' },
        { word: 'No', translation: 'Yo\'q' },
        { word: 'Good morning', translation: 'Xayrli tong' },
        { word: 'Good afternoon', translation: 'Xayrli kun' },
        { word: 'Good night', translation: 'Xayrli tun' },
      ]
    },
    {
      nameKey: 'vocabFamily', color: 'border-rose-500', words: [
        { word: 'Mother', translation: 'Ona' },
        { word: 'Father', translation: 'Ota' },
        { word: 'Sister', translation: 'Opa/Singil' },
        { word: 'Brother', translation: 'Aka/Uka' },
        { word: 'Son', translation: 'O\'g\'il' },
        { word: 'Daughter', translation: 'Qiz' },
        { word: 'Grandmother', translation: 'Buvi' },
        { word: 'Grandfather', translation: 'Bobo' },
        { word: 'Aunt', translation: 'Xola/Amma' },
        { word: 'Uncle', translation: 'Tog\'a/Amaki' },
      ]
    },
    {
      nameKey: 'vocabAnimals', color: 'border-orange-500', words: [
        { word: 'Dog', translation: 'Kuchuk' },
        { word: 'Cat', translation: 'Mushuk' },
        { word: 'Lion', translation: 'Sher' },
        { word: 'Horse', translation: 'Ot' },
        { word: 'Cow', translation: 'Sigir' },
        { word: 'Sheep', translation: 'Qo\'y' },
        { word: 'Chicken', translation: 'Tovuq' },
        { word: 'Fish', translation: 'Baliq' },
        { word: 'Bird', translation: 'Qush' },
        { word: 'Bear', translation: 'Ayiq' },
      ]
    },
    {
      nameKey: 'vocabFood', color: 'border-lime-500', words: [
        { word: 'Apple', translation: 'Olma' },
        { word: 'Bread', translation: 'Non' },
        { word: 'Cheese', translation: 'Pishloq' },
        { word: 'Water', translation: 'Suv' },
        { word: 'Meat', translation: 'Go\'sht' },
        { word: 'Rice', translation: 'Guruch' },
        { word: 'Sugar', translation: 'Shakar' },
        { word: 'Salt', translation: 'Tuz' },
        { word: 'Milk', translation: 'Sut' },
        { word: 'Egg', translation: 'Tuxum' },
      ]
    },
    {
      nameKey: 'vocabTransport', color: 'border-cyan-500', words: [
        { word: 'Car', translation: 'Mashina' },
        { word: 'Bus', translation: 'Avtobus' },
        { word: 'Bicycle', translation: 'Velosiped' },
        { word: 'Train', translation: 'Poyezd' },
        { word: 'Airplane', translation: 'Samolyot' },
        { word: 'Ship', translation: 'Kema' },
        { word: 'Motorcycle', translation: 'Motosikl' },
        { word: 'Subway', translation: 'Metro' },
      ]
    },
    {
      nameKey: 'vocabJobs', color: 'border-violet-500', words: [
        { word: 'Doctor', translation: 'Shifokor' },
        { word: 'Teacher', translation: 'O\'qituvchi' },
        { word: 'Police Officer', translation: 'Politsiyachi' },
        { word: 'Firefighter', translation: 'O\'t o\'chiruvchi' },
        { word: 'Engineer', translation: 'Muhandis' },
        { word: 'Farmer', translation: 'Fermer' },
        { word: 'Driver', translation: 'Haydovchi' },
        { word: 'Singer', translation: 'Qo\'shiqchi' },
      ]
    },
     {
      nameKey: 'vocabCommonNouns', color: 'border-gray-500', words: [
          { word: 'Time', translation: 'Vaqt' },
          { word: 'Person', translation: 'Odam/Shaxs' },
          { word: 'Year', translation: 'Yil' },
          { word: 'Way', translation: 'Yo\'l' },
          { word: 'Day', translation: 'Kun' },
          { word: 'Thing', translation: 'Narsa' },
          { word: 'Man', translation: 'Erkak' },
          { word: 'World', translation: 'Dunyo' },
          { word: 'Life', translation: 'Hayot' },
          { word: 'Hand', translation: 'Qo\'l' },
          { word: 'Part', translation: 'Qism' },
          { word: 'Child', translation: 'Bola' },
          { word: 'Eye', translation: 'Ko\'z' },
          { word: 'Woman', translation: 'Ayol' },
          { word: 'Place', translation: 'Joy' },
          { word: 'Work', translation: 'Ish' },
          { word: 'Week', translation: 'Hafta' },
          { word: 'Case', translation: 'Holat' },
          { word: 'Point', translation: 'Nuqta' },
          { word: 'Government', translation: 'Hukumat' },
          { word: 'Company', translation: 'Kompaniya' },
          { word: 'Number', translation: 'Raqam' },
          { word: 'Group', translation: 'Guruh' },
          { word: 'Problem', translation: 'Muammo' },
          { word: 'Fact', translation: 'Fakt' },
      ]
    },
    {
      nameKey: 'vocabCommonVerbs', color: 'border-teal-500', words: [
          { word: 'Be', translation: 'Bo\'lmoq' },
          { word: 'Have', translation: 'Ega bo\'lmoq' },
          { word: 'Do', translation: 'Qilmoq' },
          { word: 'Say', translation: 'Aytmoq' },
          { word: 'Go', translation: 'Bormoq' },
          { word: 'Get', translation: 'Olmoq' },
          { word: 'Make', translation: 'Yasamoq' },
          { word: 'Know', translation: 'Bilmoq' },
          { word: 'Think', translation: 'O\'ylamoq' },
          { word: 'See', translation: 'Ko\'rmoq' },
          { word: 'Come', translation: 'Kelmoq' },
          { word: 'Want', translation: 'Xohlamoq' },
          { word: 'Look', translation: 'Qaramoq' },
          { word: 'Use', translation: 'Ishlatmoq' },
          { word: 'Find', translation: 'Topmoq' },
          { word: 'Give', translation: 'Bermoq' },
          { word: 'Tell', translation: 'Aytib bermoq' },
          { word: 'Work', translation: 'Ishlamoq' },
          { word: 'Call', translation: 'Qo\'ng\'iroq qilmoq' },
          { word: 'Try', translation: 'Harakat qilmoq' },
      ]
    },
    {
      nameKey: 'vocabCommonAdjectives', color: 'border-fuchsia-500', words: [
          { word: 'Good', translation: 'Yaxshi' },
          { word: 'New', translation: 'Yangi' },
          { word: 'First', translation: 'Birinchi' },
          { word: 'Last', translation: 'Oxirgi' },
          { word: 'Long', translation: 'Uzun' },
          { word: 'Great', translation: 'Ajoyib' },
          { word: 'Little', translation: 'Kichkina' },
          { word: 'Own', translation: 'Shaxsiy' },
          { word: 'Other', translation: 'Boshqa' },
          { word: 'Old', translation: 'Eski' },
          { word: 'Right', translation: 'To\'g\'ri' },
          { word: 'Big', translation: 'Katta' },
          { word: 'High', translation: 'Baland' },
          { word: 'Different', translation: 'Har xil' },
          { word: 'Small', translation: 'Kichik' },
          { word: 'Large', translation: 'Katta' },
          { word: 'Next', translation: 'Keyingi' },
          { word: 'Early', translation: 'Erta' },
          { word: 'Young', translation: 'Yosh' },
          { word: 'Important', translation: 'Muhim' },
      ]
    },
    {
      nameKey: 'vocabBodyParts', color: 'border-red-500', words: [
        { word: 'Head', translation: 'Bosh' },
        { word: 'Face', translation: 'Yuz' },
        { word: 'Eye', translation: 'Ko\'z' },
        { word: 'Nose', translation: 'Burun' },
        { word: 'Mouth', translation: 'Og\'iz' },
        { word: 'Ear', translation: 'Quloq' },
        { word: 'Hair', translation: 'Soch' },
        { word: 'Hand', translation: 'Qo\'l (panja)' },
        { word: 'Arm', translation: 'Qo\'l' },
        { word: 'Leg', translation: 'Oyoq' },
        { word: 'Foot', translation: 'Oyoq (panja)' },
        { word: 'Finger', translation: 'Barmoq' },
      ]
    }
  ];

  grammarData: GrammarLesson[] = [
    {
      titleKey: 'grammarToBeTitle',
      explanationKey: 'grammarToBeExp',
      examples: [
        { en: 'I am a student.', uz: 'Men talabaman.' },
        { en: 'You are happy.', uz: 'Siz xursandsiz.' },
        { en: 'He is a doctor.', uz: 'U shifokor.' },
      ]
    },
    {
      titleKey: 'grammarPresentSimpleTitle',
      explanationKey: 'grammarPresentSimpleExp',
      examples: [
        { en: 'I play football.', uz: 'Men futbol o\'ynayman.' },
        { en: 'She works in an office.', uz: 'U ofisda ishlaydi.' },
      ]
    },
     {
      titleKey: 'grammarPresentContinuousTitle',
      explanationKey: 'grammarPresentContinuousExp',
      examples: [
        { en: 'I am reading a book.', uz: 'Men kitob o\'qiyapman.' },
        { en: 'They are playing outside.', uz: 'Ular tashqarida o\'ynashyapti.' },
      ]
    },
    {
      titleKey: 'grammarPastSimpleTitle',
      explanationKey: 'grammarPastSimpleExp',
      examples: [
        { en: 'I walked to school yesterday.', uz: 'Men kecha maktabga piyoda bordim.' },
        { en: 'She saw a movie last night.', uz: 'U o\'tgan tun kino ko\'rdi. (Irregular)' },
      ]
    },
    {
      titleKey: 'grammarFutureSimpleTitle',
      explanationKey: 'grammarFutureSimpleExp',
      examples: [
        { en: 'I will call you tomorrow.', uz: 'Men senga ertaga qo\'ng\'iroq qilaman. (Promise)' },
        { en: 'I am going to visit my grandmother next week.', uz: 'Men kelasi hafta buvimni ko\'rgani boraman. (Plan)' },
        { en: 'It will rain later.', uz: 'Keyinroq yomg\'ir yog\'adi. (Prediction)' }
      ]
    },
    {
      titleKey: 'grammarPrepositionsTitle',
      explanationKey: 'grammarPrepositionsExp',
      examples: [
        { en: 'The cat is on the table.', uz: 'Mushuk stolning ustida.' },
        { en: 'The ball is under the chair.', uz: 'To\'p stulning ostida.' },
        { en: 'He is in the garden.', uz: 'U bog\'da.' },
        { en: 'We go to school at 8 o\'clock.', uz: 'Biz maktabga soat 8 da boramiz.' }
      ]
    },
    {
      titleKey: 'grammarArticlesTitle',
      explanationKey: 'grammarArticlesExp',
      examples: [
        { en: 'I see a dog.', uz: 'Men kuchukni ko\'ryapman.' },
        { en: 'She has an apple.', uz: 'Unda olma bor.' },
        { en: 'The sun is very hot.', uz: 'Quyosh juda issiq. (Specific)' },
      ]
    }
  ];

  murphyData: MurphyLesson[] = [
    {
      unit: 1, titleKey: 'murphyUnit1Title', explanationKey: 'murphyUnit1Exp',
      examples: [
        { en: 'I am cold. Can you close the window, please?', uz: 'Men sovqotdim. Iltimos, derazani yopa olasizmi?' },
        { en: 'My sister is a teacher.', uz: 'Mening opam o\'qituvchi.' },
        { en: 'They are in the garden.', uz: 'Ular bog\'da.' },
      ]
    },
    {
      unit: 2, titleKey: 'murphyUnit2Title', explanationKey: 'murphyUnit2Exp',
      examples: [
        { en: 'Please be quiet. I am working.', uz: 'Iltimos, jim bo\'ling. Men ishlayapman.' },
        { en: 'Look! It is raining outside.', uz: 'Qarang! Tashqarida yomg\'ir yog\'yapti.' },
        { en: 'The children are playing in the park.', uz: 'Bolalar parkda o\'ynashyapti.' },
      ]
    },
    {
      unit: 3, titleKey: 'murphyUnit3Title', explanationKey: 'murphyUnit3Exp',
      examples: [
        { en: 'Nurses look after patients in hospitals.', uz: 'Hamshiralar kasalxonalarda bemorlarga qarashadi.' },
        { en: 'I usually go away at weekends.', uz: 'Men odatda dam olish kunlari biror joyga boraman.' },
        { en: 'The earth goes round the sun.', uz: 'Yer quyosh atrofida aylanadi.' },
      ]
    },
     {
      unit: 4, titleKey: 'murphyUnit4Title', explanationKey: 'murphyUnit4Exp',
      examples: [
        { en: 'We enjoyed the party last night.', uz: 'Biz kecha kechqurun bazmdan zavqlandik.' },
        { en: 'I studied for three hours yesterday.', uz: 'Men kecha uch soat dars qildim.' },
        { en: 'Mozart wrote more than 600 pieces of music.', uz: 'Motsart 600 dan ortiq musiqa asari yozgan.' },
      ]
    },
     {
      unit: 5, titleKey: 'murphyUnit5Title', explanationKey: 'murphyUnit5Exp',
      examples: [
        { en: 'I was tired last night.', uz: 'Men kecha kechqurun charchagan edim.' },
        { en: 'The weather was nice yesterday.', uz: 'Kecha havo yaxshi edi.' },
        { en: 'You were late for the meeting this morning.', uz: 'Siz bugun ertalab yig\'ilishga kech qoldingiz.' },
      ]
    },
    {
      unit: 6, titleKey: 'murphyUnit6Title', explanationKey: 'murphyUnit6Exp',
      examples: [
        { en: 'I have lost my keys. I can\'t find them.', uz: 'Men kalitlarimni yo\'qotib qo\'ydim. Ularni topa olmayapman.' },
        { en: 'She has just finished her homework.', uz: 'U hozirgina uy vazifasini tugatdi.' },
        { en: 'Have you ever been to Japan?', uz: 'Siz hech Yaponiyada bo\'lganmisiz?' },
      ]
    },
    {
      unit: 7, titleKey: 'murphyUnit7Title', explanationKey: 'murphyUnit7Exp',
      examples: [
        { en: 'I will call you tomorrow, I promise.', uz: 'Men senga ertaga qo\'ng\'iroq qilaman, va\'da beraman.' },
        { en: 'It will probably rain later.', uz: 'Keyinroq yomg\'ir yog\'sa kerak.' },
        { en: 'We shall meet at the station at 10 o\'clock.', uz: 'Biz soat 10 da stansiyada uchrashamiz.' },
      ]
    },
     {
      unit: 8, titleKey: 'murphyUnit8Title', explanationKey: 'murphyUnit8Exp',
      examples: [
        { en: 'I can play the piano very well.', uz: 'Men pianinoni juda yaxshi chala olaman.' },
        { en: 'He could swim when he was five years old.', uz: 'U besh yoshida suza olardi.' },
        { en: 'Could you open the door, please?', uz: 'Iltimos, eshikni ocha olasizmi?' },
      ]
    },
    {
      unit: 9, titleKey: 'murphyUnit9Title', explanationKey: 'murphyUnit9Exp',
      examples: [
        { en: 'There is a big tree in the garden.', uz: 'Bog\'da katta daraxt bor.' },
        { en: 'There are twenty students in my class.', uz: 'Mening sinfimda yigirmata o\'quvchi bor.' },
        { en: 'Is there a hotel near here?', uz: 'Bu yaqin atrofda mehmonxona bormi?' },
      ]
    },
     {
      unit: 10, titleKey: 'murphyUnit10Title', explanationKey: 'murphyUnit10Exp',
      examples: [
        { en: 'I need a pen and some paper.', uz: 'Menga ruchka va bir oz qog\'oz kerak.' },
        { en: 'She is an artist.', uz: 'U rassom.' },
        { en: 'The moon is very bright tonight.', uz: 'Oy bu kecha juda yorug\'.' },
      ]
    }
  ];

  selectTopic(topic: (typeof this.topics)[0]) {
    this.selectedTopic.set(topic.id as 'alphabet' | 'vocabulary' | 'grammar' | 'murphy');
    this.progressService.completeLesson(topic.id);
  }

  goBack() {
    this.selectedTopic.set(null);
  }
  
  speak(text: string) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Sorry, your browser does not support text-to-speech.');
    }
  }
}
