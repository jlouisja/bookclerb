import countBy, { toRanked } from './countBy.js';

export default function topGenre({ books }) {
	const breakdown = toRanked(countBy(books, (b) => b.genre));

	if (breakdown.length === 0) {
		return { id: 'topGenre', title: 'Most read genre', data: null };
	}

	const topCount = breakdown[0].count;
	const total = breakdown.reduce((sum, g) => sum + g.count, 0);

	return {
		id: 'topGenre',
		title: 'Most read genre',
		data: {
			top: breakdown.filter((g) => g.count === topCount),
			// full list with a percentage, ready for the bar graphic
			breakdown: breakdown.map((g) => ({
				...g,
				percent: Math.round((g.count / total) * 100),
			})),
		},
	};
}
