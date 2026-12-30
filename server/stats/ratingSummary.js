import Rating from '../src/models/ratingsModel.js';
import Book from '../src/models/bookModel.js';
import Member from '../src/models/memberModel.js';

// average of book's member ratings - ignoring 0 / missing ratings

const getAverageRating = (ratings = {}) => {
	const values = Object.values(ratings).filter(
		(v) => typeof v === 'number' && v !== 0
	);
	return values.length > 0
		? values.reduce((sum, value) => sum + value, 0) / values.length
		: null;
};

const toEntry = (book, average, count) => {
	return {
		bookId: book._id,
		title: book.title,
		author: book.book_author,
		image_url: book.image_url,
		average: Number(average.toFixed(2)),
		ratingCount: count,
	};
};

export default function ratingSummary({ books, ratingsByBook }) {
	const scored = [];

	for (const book of books) {
		const ratings = ratingsByBook.get(String(book._id));
		const average = getAverageRating(ratings);
		if (average !== null) {
			const count = Object.values(ratings).filter((v) => v > 0).length;
			scored.push(toEntry(book, average, count));
		}
	}
	if (scored.length === 0) {
		return { id: 'ratingSummary', title: 'Ratings', data: null };
	}
	const highest = Math.max(...scored.map((entry) => entry.average));
	const lowest = Math.min(...scored.map((entry) => entry.average));

	return {
		id: 'ratingSummary',
		title: 'Ratings',
		data: {
			highest: scored.filter((s) => s.average === highest),
			lowest: scored.filter((s) => s.average === lowest),
			clubAverage: Number(
				scored.reduce((sum, entry) => sum + entry.average, 0) / scored.length
			).toFixed(2),
		},
	};
}
