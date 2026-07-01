import { Routes } from '@angular/router';
import { BookComponent } from './book/book';

export const routes: Routes = [
  { path: 'book', component: BookComponent },
  { path: '', redirectTo: '/book', pathMatch: 'full' }
];
