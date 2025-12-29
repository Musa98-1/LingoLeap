import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LessonsComponent } from './components/lessons/lessons.component';
import { ExercisesComponent } from './components/exercises/exercises.component';
import { GamesComponent } from './components/games/games.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { ProfileComponent } from './components/profile/profile.component';
import { TutorComponent } from './components/tutor/tutor.component';
import { DailyChallengeComponent } from './components/daily-challenge/daily-challenge.component';
import { AuthComponent } from './components/auth/auth.component';
import { authGuard } from './guards/auth.guard';
import { publicGuard } from './guards/public.guard';


export const APP_ROUTES: Routes = [
  { path: 'auth', component: AuthComponent, title: 'LingoLeap - Login', canActivate: [publicGuard] },
  { path: '', component: HomeComponent, title: 'LingoLeap - Home', canActivate: [authGuard] },
  { path: 'lessons', component: LessonsComponent, title: 'LingoLeap - Lessons', canActivate: [authGuard] },
  { path: 'exercises', component: ExercisesComponent, title: 'LingoLeap - Exercises', canActivate: [authGuard] },
  { path: 'games', component: GamesComponent, title: 'LingoLeap - Games', canActivate: [authGuard] },
  { path: 'daily-challenge', component: DailyChallengeComponent, title: 'LingoLeap - Daily Challenge', canActivate: [authGuard] },
  { path: 'tutor', component: TutorComponent, title: 'LingoLeap - Tutor AI', canActivate: [authGuard] },
  { path: 'about', component: AboutComponent, title: 'LingoLeap - About', canActivate: [authGuard] },
  { path: 'contact', component: ContactComponent, title: 'LingoLeap - Contact', canActivate: [authGuard] },
  { path: 'profile', component: ProfileComponent, title: 'LingoLeap - Profile', canActivate: [authGuard] },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];