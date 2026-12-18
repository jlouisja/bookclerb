import {
	Component,
	HostListener,
	inject,
	input,
	output,
	signal,
} from '@angular/core';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';
import { Book } from '../../models/book';
import { BookService } from '../../services/book';

const MONTHS = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December',
];
@Component({
	imports: [],
	selector: 'app-book-dialog',
	styleUrl: './book-dialog.css',
	templateUrl: './book-dialog.html',
})
export class BookDialog {
	private readonly bookService = inject(BookService);

	readonly bookId = input.required<string>();
	readonly closed = output<void>();

	readonly book = signal<Book | null>(null);
	readonly loading = signal(true);
	readonly error = signal(false);

	constructor() {
		toObservable(this.bookId)
			.pipe(
				tap(() => {
					this.loading.set(true);
					this.error.set(false);
				}),
				switchMap((id) => this.bookService.getBook(id)),
				takeUntilDestroyed()
			)
			.subscribe({
				next: (book) => {
					this.book.set(book);
					this.loading.set(false);
				},
				error: () => {
					this.error.set(true);
					this.loading.set(false);
				},
			});
	}

	@HostListener('document:keydown.escape')
	close(): void {
		this.closed.emit();
	}

	monthName(n: number): string {
		return MONTHS[n - 1] ?? '';
	}
}
