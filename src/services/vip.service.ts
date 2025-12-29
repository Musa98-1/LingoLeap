import { Injectable, signal, effect, inject } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class VipService {
  private authService = inject(AuthService);
  hasVipAccess = signal<boolean>(false);

  constructor() {
    effect(() => {
      const currentUser = this.authService.currentUser();
      if (currentUser) {
        this.loadVipStatus(currentUser.uid);
      } else {
        // Reset on logout
        this.hasVipAccess.set(false);
      }
    });
  }

  private loadVipStatus(uid: string) {
    const vipStatus = localStorage.getItem(`vipAccess_${uid}`);
    this.hasVipAccess.set(vipStatus === 'true');
  }

  purchaseVip() {
    const currentUser = this.authService.currentUser();
    if (currentUser) {
      localStorage.setItem(`vipAccess_${currentUser.uid}`, 'true');
      this.hasVipAccess.set(true);
    }
  }
}
