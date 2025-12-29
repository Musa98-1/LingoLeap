import { Component, ChangeDetectionStrategy, signal, inject, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';

interface PronunciationWord {
  en: string;
  uz: string;
  pronunciation: string;
}

@Component({
  selector: 'app-speaking',
  templateUrl: './speaking.component.html',
  imports: [FormsModule]
})
export class SpeakingComponent {
  languageService = inject(LanguageService);
  
  allWords: PronunciationWord[] = [
    // Greetings & Basics
    { en: 'Hello', uz: 'Salom', pronunciation: '/həˈloʊ/' },
    { en: 'Goodbye', uz: 'Xayr', pronunciation: '/ɡʊdˈbaɪ/' },
    { en: 'Please', uz: 'Iltimos', pronunciation: '/pliːz/' },
    { en: 'Thank you', uz: 'Rahmat', pronunciation: '/θæŋk juː/' },
    { en: 'Yes', uz: 'Ha', pronunciation: '/jes/' },
    { en: 'No', uz: 'Yo\'q', pronunciation: '/noʊ/' },
    { en: 'Excuse me', uz: 'Kechirasiz', pronunciation: '/ɪkˈskjuːs miː/' },
    // People & Family
    { en: 'Man', uz: 'Erkak', pronunciation: '/mæn/' },
    { en: 'Woman', uz: 'Ayol', pronunciation: '/ˈwʊmən/' },
    { en: 'Family', uz: 'Oila', pronunciation: '/ˈfæməli/' },
    { en: 'Friend', uz: 'Do\'st', pronunciation: '/frend/' },
    { en: 'Teacher', uz: 'O\'qituvchi', pronunciation: '/ˈtiːtʃər/' },
    { en: 'Student', uz: 'O\'quvchi', pronunciation: '/ˈstjuːdənt/' },
    // Common Objects
    { en: 'Book', uz: 'Kitob', pronunciation: '/bʊk/' },
    { en: 'Car', uz: 'Mashina', pronunciation: '/kɑːr/' },
    { en: 'Computer', uz: 'Kompyuter', pronunciation: '/kəmˈpjuːtər/' },
    { en: 'House', uz: 'Uy', pronunciation: '/haʊs/' },
    { en: 'Chair', uz: 'Stul', pronunciation: '/tʃer/' },
    { en: 'Table', uz: 'Stol', pronunciation: '/ˈteɪbəl/' },
    { en: 'Phone', uz: 'Telefon', pronunciation: '/foʊn/' },
    { en: 'Key', uz: 'Kalit', pronunciation: '/kiː/' },
    // Food & Drink
    { en: 'Water', uz: 'Suv', pronunciation: '/ˈwɔːtər/' },
    { en: 'Apple', uz: 'Olma', pronunciation: '/ˈæpəl/' },
    { en: 'Bread', uz: 'Non', pronunciation: '/bred/' },
    { en: 'Tea', uz: 'Choy', pronunciation: '/tiː/' },
    { en: 'Coffee', uz: 'Qahva', pronunciation: '/ˈkɒfi/' },
    { en: 'Rice', uz: 'Guruch', pronunciation: '/raɪs/' },
    // Animals
    { en: 'Dog', uz: 'Kuchuk', pronunciation: '/dɔːɡ/' },
    { en: 'Cat', uz: 'Mushuk', pronunciation: '/kæt/' },
    { en: 'Fish', uz: 'Baliq', pronunciation: '/fɪʃ/' },
    { en: 'Bird', uz: 'Qush', pronunciation: '/bɜːrd/' },
    { en: 'Horse', uz: 'Ot', pronunciation: '/hɔːrs/' },
    // Places
    { en: 'School', uz: 'Maktab', pronunciation: '/skuːl/' },
    { en: 'Home', uz: 'Uy', pronunciation: '/hoʊm/' },
    { en: 'City', uz: 'Shahar', pronunciation: '/ˈsɪti/' },
    { en: 'Country', uz: 'Mamlakat', pronunciation: '/ˈkʌntri/' },
    { en: 'World', uz: 'Dunyo', pronunciation: '/wɜːrld/' },
    { en: 'Hospital', uz: 'Kasalxona', pronunciation: '/ˈhɒspɪtl/' },
    // Time
    { en: 'Today', uz: 'Bugun', pronunciation: '/təˈdeɪ/' },
    { en: 'Tomorrow', uz: 'Ertaga', pronunciation: '/təˈmɒroʊ/' },
    { en: 'Yesterday', uz: 'Kecha', pronunciation: '/ˈjestərdeɪ/' },
    { en: 'Time', uz: 'Vaqt', pronunciation: '/taɪm/' },
    { en: 'Year', uz: 'Yil', pronunciation: '/jɪər/' },
    { en: 'Month', uz: 'Oy', pronunciation: '/mʌnθ/' },
    { en: 'Week', uz: 'Hafta', pronunciation: '/wiːk/' },
    { en: 'Day', uz: 'Kun', pronunciation: '/deɪ/' },
    { en: 'Hour', uz: 'Soat', pronunciation: '/ˈaʊər/' },
    { en: 'Minute', uz: 'Daqiqa', pronunciation: '/ˈmɪnɪt/' },
    // Common Verbs
    { en: 'Be', uz: 'Bo\'lmoq', pronunciation: '/biː/' },
    { en: 'Have', uz: 'Ega bo\'lmoq', pronunciation: '/hæv/' },
    { en: 'Do', uz: 'Qilmoq', pronunciation: '/duː/' },
    { en: 'Say', uz: 'Aytmoq', pronunciation: '/seɪ/' },
    { en: 'Go', uz: 'Bormoq', pronunciation: '/ɡoʊ/' },
    { en: 'Get', uz: 'Olmoq', pronunciation: '/ɡet/' },
    { en: 'Make', uz: 'Yasamoq', pronunciation: '/meɪk/' },
    { en: 'Know', uz: 'Bilmoq', pronunciation: '/noʊ/' },
    { en: 'Think', uz: 'O\'ylamoq', pronunciation: '/θɪŋk/' },
    { en: 'See', uz: 'Ko\'rmoq', pronunciation: '/siː/' },
    { en: 'Come', uz: 'Kelmoq', pronunciation: '/kʌm/' },
    { en: 'Want', uz: 'Xohlamoq', pronunciation: '/wɒnt/' },
    { en: 'Look', uz: 'Qaramoq', pronunciation: '/lʊk/' },
    { en: 'Use', uz: 'Ishlatmoq', pronunciation: '/juːz/' },
    { en: 'Find', uz: 'Topmoq', pronunciation: '/faɪnd/' },
    { en: 'Give', uz: 'Bermoq', pronunciation: '/ɡɪv/' },
    { en: 'Tell', uz: 'Aytib bermoq', pronunciation: '/tel/' },
    { en: 'Work', uz: 'Ishlamoq', pronunciation: '/wɜːrk/' },
    { en: 'Call', uz: 'Qo\'ng\'iroq qilmoq', pronunciation: '/kɔːl/' },
    { en: 'Try', uz: 'Harakat qilmoq', pronunciation: '/traɪ/' },
    { en: 'Ask', uz: 'So\'ramoq', pronunciation: '/æsk/' },
    { en: 'Need', uz: 'Muhtoj bo\'lmoq', pronunciation: '/niːd/' },
    { en: 'Feel', uz: 'His qilmoq', pronunciation: '/fiːl/' },
    { en: 'Learn', uz: 'O\'rganmoq', pronunciation: '/lɜːrn/' },
    { en: 'Speak', uz: 'Gapirmoq', pronunciation: '/spiːk/' },
    { en: 'Read', uz: 'O\'qimoq', pronunciation: '/riːd/' },
    { en: 'Write', uz: 'Yozmoq', pronunciation: '/raɪt/' },
    // Common Adjectives
    { en: 'Good', uz: 'Yaxshi', pronunciation: '/ɡʊd/' },
    { en: 'Bad', uz: 'Yomon', pronunciation: '/bæd/' },
    { en: 'Big', uz: 'Katta', pronunciation: '/bɪɡ/' },
    { en: 'Small', uz: 'Kichik', pronunciation: '/smɔːl/' },
    { en: 'Happy', uz: 'Xursand', pronunciation: '/ˈhæpi/' },
    { en: 'Sad', uz: 'Xafa', pronunciation: '/sæd/' },
    { en: 'Beautiful', uz: 'Go\'zal', pronunciation: '/ˈbjuːtɪfəl/' },
    { en: 'Ugly', uz: 'Xunuk', pronunciation: '/ˈʌɡli/' },
    { en: 'New', uz: 'Yangi', pronunciation: '/njuː/' },
    { en: 'Old', uz: 'Eski', pronunciation: '/oʊld/' },
    { en: 'Easy', uz: 'Oson', pronunciation: '/ˈiːzi/' },
    { en: 'Difficult', uz: 'Qiyin', pronunciation: '/ˈdɪfɪkəlt/' },
    { en: 'Interesting', uz: 'Qiziqarli', pronunciation: '/ˈɪntrəstɪŋ/' },
    // Numbers
    { en: 'One', uz: 'Bir', pronunciation: '/wʌn/' },
    { en: 'Two', uz: 'Ikki', pronunciation: '/tuː/' },
    { en: 'Three', uz: 'Uch', pronunciation: '/θriː/' },
    { en: 'Four', uz: 'To\'rt', pronunciation: '/fɔːr/' },
    { en: 'Five', uz: 'Besh', pronunciation: '/faɪv/' },
    // Colors
    { en: 'Red', uz: 'Qizil', pronunciation: '/red/' },
    { en: 'Green', uz: 'Yashil', pronunciation: '/ɡriːn/' },
    { en: 'Blue', uz: 'Ko\'k', pronunciation: '/bluː/' },
    { en: 'Yellow', uz: 'Sariq', pronunciation: '/ˈjeloʊ/' },
    { en: 'Black', uz: 'Qora', pronunciation: '/blæk/' },
    { en: 'White', uz: 'Oq', pronunciation: '/waɪt/' },
    // Nature
    { en: 'Sun', uz: 'Quyosh', pronunciation: '/sʌn/' },
    { en: 'Moon', uz: 'Oy', pronunciation: '/muːn/' },
    { en: 'Star', uz: 'Yulduz', pronunciation: '/stɑːr/' },
    { en: 'Sky', uz: 'Osmon', pronunciation: '/skaɪ/' },
    { en: 'Tree', uz: 'Daraxt', pronunciation: '/triː/' },
    { en: 'Flower', uz: 'Gul', pronunciation: '/ˈflaʊər/' },
    { en: 'Weather', uz: 'Ob-havo', pronunciation: '/ˈweðər/' },
  ].sort((a, b) => a.en.localeCompare(b.en)); // Sort alphabetically
  
  searchQuery = signal('');

  filteredWords = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    if (!query) {
      return this.allWords;
    }
    return this.allWords.filter(word => 
      word.en.toLowerCase().includes(query) || 
      word.uz.toLowerCase().includes(query)
    );
  });
  
  speak(text: string) {
    if ('speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      
      // Ensure the synthesis engine is not in a paused state.
      if (synth.paused) {
        synth.resume();
      }
      
      // Stop any currently playing speech to avoid overlaps or queueing issues.
      if (synth.speaking) {
        synth.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9; // Slightly slower for better clarity for learners
      utterance.pitch = 1;
      
      // Add a small delay before speaking to handle some browser race conditions
      setTimeout(() => {
        synth.speak(utterance);
      }, 100);

    } else {
      alert('Sorry, your browser does not support text-to-speech.');
    }
  }
}