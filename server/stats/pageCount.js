const countEntry = (book) => ({
	bookId: book._id,
	title: book.title,
	author: book.book_author,
	image_url: book.image_url,
	pages: book.pages,
});

export default function pageCount({ books }) {
	// exclude books without a page count
	const counts = books.filter(
		(b) => typeof b.pages === 'number' && b.pages > 0
	);

	if (counts.length === 0) {
		return { id: 'pageCount', title: 'Page Count Distribution', data: null };
	}

	const sizes = counts.map((b) => b.pages);
	const smallest = Math.min(...sizes);
	const largest = Math.max(...sizes);
	const median = (() => {
		const sorted = [...sizes].sort((a, b) => a - b);
		const mid = Math.floor(sorted.length / 2);
		return sorted.length % 2 !== 0
			? sorted[mid]
			: (sorted[mid - 1] + sorted[mid]) / 2;
	})();
	const total = sizes.reduce((sum, s) => sum + s, 0);

	return {
		id: 'pageCount',
		title: 'Page Count Distribution',
		data: {
			smallest: counts.filter((b) => b.pages === smallest).map(countEntry),
			largest: counts.filter((b) => b.pages === largest).map(countEntry),
			totalPageCount: total,
			avgPageCount: Math.round(total / counts.length),
			medianPageCount: median,
			booksCounted: counts.length,
			booksMissingPageCount: books.length - counts.length,
		},
	};
}
