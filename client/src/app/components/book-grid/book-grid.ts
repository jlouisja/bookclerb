import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { switchMap, tap } from 'rxjs';
import { Book } from '../../models/book';
import { BookService } from '../../services/book';
import { BookDialog } from '../book-dialog/book-dialog';

const MONTHS = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'Jun',
	'Jul',
	'Aug',
	'Sep',
	'Oct',
	'Nov',
	'Dec',
];

@Component({
	imports: [BookDialog],
	selector: 'app-book-grid',
	styleUrl: './book-grid.css',
	templateUrl: './book-grid.html',
})
export class BookGrid {
	private readonly route = inject(ActivatedRoute);
	private readonly bookService = inject(BookService);

	readonly year = signal(new Date().getFullYear());
	readonly books = signal<Book[]>([]);
	readonly loading = signal(true);
	readonly error = signal(false);
	readonly selectedId = signal<string | null>(null);

	constructor() {
		this.route.paramMap
			.pipe(
				tap((params) => {
					this.year.set(Number(params.get('year')));
					this.loading.set(true);
					this.error.set(false);
					this.selectedId.set(null);
				}),
				switchMap((params) =>
					this.bookService.getBooksByYear(Number(params.get('year')))
				),
				takeUntilDestroyed()
			)
			.subscribe({
				next: (books) => {
					this.books.set(books);
					this.loading.set(false);
				},
				error: () => {
					this.error.set(true);
					this.loading.set(false);
				},
			});
	}

	month(n: number): string {
		return MONTHS[n - 1] ?? '';
	}
}
