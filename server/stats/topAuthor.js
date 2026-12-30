import countBy, { toRanked } from './countBy.js';

export default function topAuthor({ books }) {
	const ranked = toRanked(countBy(books, (b) => b.book_author));
	const topCount = ranked[0]?.count ?? 0;

	// only used if we read the same author more than once
	if (topCount < 2) {
		return { id: 'topAuthor', title: 'Most Read Author', data: null };
	}

	return {
		id: 'topAuthor',
		title: 'Most Read Author',
		data: {
			authors: ranked.filter((r) => r.count === topCount),
			books: books
				.filter((b) =>
					ranked.some(
						(r) => r.count === topCount && r.name === b.book_author?.trim()
					)
				)
				.map((b) => ({ title: b.title, image_url: b.image_url })),
		},
	};
}
