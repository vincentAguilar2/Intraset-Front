import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Fichaje } from './pages/fichaje/fichaje';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'fichaje', component: Fichaje },
  { path: '**', redirectTo: '' },
];
