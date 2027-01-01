export interface BookEntry {
	bookId: string;
	title: string;
	author?: string;
	image_url?: string;
	pages?: number;
	average?: number;
	memberId: string;
	ratingCount?: number;
}

export interface RatingSummaryStat {
	id: 'ratingSummary';
	title: string;
	data: {
		highest?: BookEntry[];
		lowest?: BookEntry[];
		clubAverage: number;
	} | null;
}
export interface TopAuthorStat {
	id: 'topAuthor';
	title: string;
	data: {
		authors: { name: string; count: number }[];
		books: { title: string; image_url?: string }[];
	} | null;
}
export interface TopGenreStat {
	id: 'topGenre';
	title: string;
	data: {
		top: { name: string; count: number }[];
		breakdown: { name: string; count: number; percent: number }[];
	} | null;
}
export interface AuthorGenderStat {
	id: 'authorGender';
	title: string;
	data: {
		female: number;
		male: number;
		other: number;
		unknown: number;
		total: number;
		femalePercent: number;
		malePercent: number;
	};
}
export interface PageCountStat {
	id: 'pageCount';
	title: string;
	data: {
		smallest: BookEntry[];
		largest: BookEntry[];
		totalPages: number;
		averagePages: number;
		booksCounted: number;
		booksMissingPages: number;
	} | null;
}

// fallback for unknown stats, the client can still handle them gracefully
export interface UnknownStat {
	id: string;
	title: string;
	data: unknown;
}

export type Stat =
	| RatingSummaryStat
	| TopAuthorStat
	| TopGenreStat
	| AuthorGenderStat
	| PageCountStat
	| UnknownStat;

export interface YearWrap {
	year: number;
	bookCount: number;
	stats: Stat[];
}
