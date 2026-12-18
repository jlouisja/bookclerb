import { Routes } from '@angular/router';
import { BookGrid } from './components/book-grid/book-grid';

const currentYear = new Date().getFullYear();

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: `year/${currentYear}` },
	{ path: 'year/:year', component: BookGrid },
	{ path: '**', redirectTo: `year/${currentYear}` },
];
