import { Component, ChangeDetectionStrategy, output, inject, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-purchase-modal',
  templateUrl: './purchase-modal.component.html',
})
export class PurchaseModalComponent {
  languageService = inject(LanguageService);
  
  close = output<void>();
  purchase = output<void>();
  
  isCopied = signal(false);
  
  onPurchase() {
    this.purchase.emit();
  }
  
  onClose() {
    this.close.emit();
  }

  copyCardNumber(cardNumber: string) {
    // This API is available in secure contexts (HTTPS)
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cardNumber.replace(/\s/g, '')).then(() => {
        this.isCopied.set(true);
        setTimeout(() => this.isCopied.set(false), 2000);
      }).catch(err => console.error('Failed to copy text: ', err));
    } else {
      // Fallback for non-secure contexts
      alert('Copy feature is available only on secure sites (HTTPS).');
    }
  }
}
