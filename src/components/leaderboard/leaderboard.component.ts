import { Component, ChangeDetectionStrategy, inject, signal, effect, OnDestroy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { ProgressService } from '../../services/progress.service';
import { AuthService } from '../../services/auth.service';

interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  avatarUrl: string;
  isCurrentUser: boolean;
}

@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.component.html',
  imports: [NgOptimizedImage]
})
export class LeaderboardComponent implements OnDestroy {
  languageService = inject(LanguageService);
  progressService = inject(ProgressService);
  authService = inject(AuthService);

  // Pool of all potential users to simulate a larger community
  private allUsersPool: Omit<LeaderboardUser, 'rank'>[] = [
    { name: 'Sophia', xp: 12500, avatarUrl: 'https://picsum.photos/seed/user1/40/40', isCurrentUser: false },
    { name: 'Liam', xp: 11800, avatarUrl: 'https://picsum.photos/seed/user2/40/40', isCurrentUser: false },
    { name: 'Olivia', xp: 11250, avatarUrl: 'https://picsum.photos/seed/user3/40/40', isCurrentUser: false },
    { name: 'Noah', xp: 10500, avatarUrl: 'https://picsum.photos/seed/user4/40/40', isCurrentUser: false },
    { name: 'Emma', xp: 9200, avatarUrl: 'https://picsum.photos/seed/user5/40/40', isCurrentUser: false },
    { name: 'James', xp: 8750, avatarUrl: 'https://picsum.photos/seed/user6/40/40', isCurrentUser: false },
    { name: 'Ava', xp: 8100, avatarUrl: 'https://picsum.photos/seed/user7/40/40', isCurrentUser: false },
    { name: 'William', xp: 7600, avatarUrl: 'https://picsum.photos/seed/user8/40/40', isCurrentUser: false },
    { name: 'Isabella', xp: 7150, avatarUrl: 'https://picsum.photos/seed/user9/40/40', isCurrentUser: false },
    { name: 'Mason', xp: 6800, avatarUrl: 'https://picsum.photos/seed/user10/40/40', isCurrentUser: false },
    { name: 'Harper', xp: 6500, avatarUrl: 'https://picsum.photos/seed/user11/40/40', isCurrentUser: false },
    { name: 'Ethan', xp: 6200, avatarUrl: 'https://picsum.photos/seed/user12/40/40', isCurrentUser: false },
  ];
  private currentUserData: Omit<LeaderboardUser, 'rank'> = { 
    name: 'You', 
    xp: 0, 
    avatarUrl: 'https://picsum.photos/seed/user/40/40', 
    isCurrentUser: true 
  };
  
  users = signal<LeaderboardUser[]>([]);
  private onlineUsersSubset = signal<Omit<LeaderboardUser, 'rank'>[]>([]);
  private onlineStatusInterval: any;

  constructor() {
    this.updateOnlineUsers(); // Set initial online users
    this.onlineStatusInterval = setInterval(() => this.updateOnlineUsers(), 7000); // Change online users every 7 seconds

    effect(() => {
      // This effect runs whenever user's XP, avatar, or the list of online users changes
      const currentUserXp = this.progressService.userXp();
      const currentOnlineUsers = this.onlineUsersSubset();
      const currentUser = this.authService.currentUser();
      const currentUserAvatar = this.authService.profilePictureUrl();

      // Update current user's data reactively
      this.currentUserData.xp = currentUserXp;
      this.currentUserData.name = currentUser?.displayName || 'You';
      if (currentUserAvatar) {
        this.currentUserData.avatarUrl = currentUserAvatar;
      }
      
      const allOnlineUsers = [...currentOnlineUsers, this.currentUserData];
      allOnlineUsers.sort((a, b) => b.xp - a.xp);
      const rankedUsers = allOnlineUsers.map((user, index) => ({
        ...user,
        rank: index + 1
      }));
      
      this.users.set(rankedUsers);
    });
  }

  ngOnDestroy() {
    clearInterval(this.onlineStatusInterval);
  }

  private updateOnlineUsers() {
    // Simulate users coming and going online by selecting a random subset
    const shuffled = [...this.allUsersPool].sort(() => 0.5 - Math.random());
    const onlineCount = 5 + Math.floor(Math.random() * 5); // Random number of online users (5-9)
    this.onlineUsersSubset.set(shuffled.slice(0, onlineCount));
  }
}