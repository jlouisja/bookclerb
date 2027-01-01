import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { BookService } from '../../services/book';
import { WrappedService } from '../../services/wrapped';

@Component({
	imports: [RouterLink],
	selector: 'app-navbar',
	styleUrl: './navbar.css',
	templateUrl: './navbar.html',
})
export class Navbar {
	private readonly bookService = inject(BookService);
	private readonly wrappedService = inject(WrappedService);
	private readonly router = inject(Router);
	readonly currentYear = new Date().getFullYear();
	readonly nextWrappedDate = new Date(this.currentYear, 11, 31);
	readonly years = signal<number[]>([this.currentYear]);

	// show wrapped section for each year only after the next wrapped date has passed
	readonly showWrapped = signal<boolean>(new Date() > this.nextWrappedDate);

	readonly selectedYear = toSignal(
		this.router.events.pipe(
			filter((e) => e instanceof NavigationEnd),
			startWith(null),
			map(() =>
				Number(
					/\/(:year|wrapped)\/(\d+)/.exec(this.router.url)?.[1] ??
						this.currentYear
				)
			)
		),
		{ initialValue: this.currentYear }
	);

	constructor() {
		this.bookService.getYears().subscribe({
			next: (years) => {
				const all = new Set([this.currentYear, ...years]);
				this.years.set([...all].sort((a, b) => b - a));
			},
		});
	}

	onYearChange(event: Event): void {
		const year = (event.target as HTMLSelectElement).value;
		const section = this.router.url.includes('/wrapped') ? 'wrapped' : '';
		this.router.navigate([`/${section}`, year]);
	}
}
