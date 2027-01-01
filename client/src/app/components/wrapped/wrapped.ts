import {
	Component,
	HostListener,
	computed,
	inject,
	signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';
import { WrappedService } from '../../services/wrapped';
import {
	AuthorGenderStat,
	PageCountStat,
	RatingSummaryStat,
	Stat,
	TopAuthorStat,
	TopGenreStat,
	YearWrap,
} from '../../models/year-wrap';
import { JsonPipe } from '@angular/common';

type Slide =
	{ kind: 'intro' } | { kind: 'outro' } | { kind: 'stat'; stat: Stat };

@Component({
	imports: [JsonPipe],
	selector: 'app-wrapped',
	styleUrl: './wrapped.css',
	templateUrl: './wrapped.html',
})
export class Wrapped {
	private readonly route = inject(ActivatedRoute);
	private readonly wrappedService = inject(WrappedService);

	readonly year = signal(new Date().getFullYear());
	readonly showWrapped = signal<boolean>(true);
	readonly wrapped = signal<YearWrap | null>(null);
	readonly loading = signal(true);
	readonly error = signal<'none' | 'empty' | 'failed'>('none');
	readonly index = signal(0);

	readonly slides = computed<Slide[]>(() => {
		const w = this.wrapped();
		if (!w) return [];
		const stats = w.stats.filter((s) => s.data != null);
		return [
			{ kind: 'intro' },
			...stats.map((stat) => ({ kind: 'stat', stat }) as Slide),
			{ kind: 'outro' },
		];
	});

	readonly currentSlide = computed(() => this.slides()[this.index()]);
	readonly isFirstSlide = computed(() => this.index() === 0);
	readonly isLastSlide = computed(
		() => this.index() === this.slides().length - 1
	);

	constructor() {
		this.route.paramMap
			.pipe(
				tap((p) => {
					this.year.set(Number(p.get('year')));
					this.loading.set(true);
					this.error.set('none');
					this.index.set(0);
				}),
				switchMap((p) => this.wrappedService.getWrapped(Number(p.get('year')))),
				takeUntilDestroyed()
			)
			.subscribe({
				next: (wrapped) => {
					this.wrapped.set(wrapped);
					this.loading.set(false);
				},
				error: (err) => {
					this.error.set(err.status === 404 ? 'empty' : 'failed');
					this.loading.set(false);
				},
			});
	}

	@HostListener('window:keydown', ['$event'])
	onKeydown(e: KeyboardEvent): void {
		if (e.key === 'ArrowRight') this.next();
		if (e.key === 'ArrowLeft') this.prev();
	}

	next(): void {
		if (!this.isLastSlide()) this.index.update((i) => i + 1);
	}

	prev(): void {
		if (!this.isFirstSlide()) this.index.update((i) => i - 1);
	}
	go(i: number): void {
		this.index.set(i);
	}

	// narrows 'Stat' for template usage
	rating(s: Stat) {
		return s as RatingSummaryStat;
	}
	gender(s: Stat) {
		return s as AuthorGenderStat;
	}
	pages(s: Stat) {
		return s as PageCountStat;
	}
	author(s: Stat) {
		return s as TopAuthorStat;
	}
	genre(s: Stat) {
		return s as TopGenreStat;
	}

	// Donut: dash length of the female arc on a circle with r = 15.915 (circumference 100).
	donutFemale(s: AuthorGenderStat): string {
		return `${s.data.femalePercent} ${100 - s.data.femalePercent}`;
	}
}
