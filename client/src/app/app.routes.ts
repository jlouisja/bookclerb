import { Routes } from '@angular/router';
import { BookGrid } from './components/book-grid/book-grid';
import { Wrapped } from './components/wrapped/wrapped';

const currentYear = new Date().getFullYear();

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: `${currentYear}` },
	{ path: ':year', component: BookGrid },
	{ path: 'wrapped/:year', component: Wrapped },
	{ path: '**', redirectTo: `year/${currentYear}` },
];
