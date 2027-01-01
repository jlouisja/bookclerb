import Rating from '../src/models/ratingsModel.js';
import Book from '../src/models/bookModel.js';
import Member from '../src/models/memberModel.js';
import stats from '../stats/index.js';
import mongoose from 'mongoose';

// YEAR IN REVIEW STATS

// route - GET /api/wrapped/:year
export const getYearWrap = async (req, res, next) => {
	try {
		const year = Number(req.params.year);
		if (!Number.isInteger(year)) {
			return res.status(400).json({ error: 'year must be an integer' });
		}
		const books = await Book.find({ yearRead: year })
			.sort({ monthRead: 1 })
			.populate('memberId', 'name')
			.lean();

		if (books.length === 0) {
			return res.status(404).json({ error: `No books found for year ${year}` });
		}
		const ratingDocs = await Rating.find({
			bookId: { $in: books.map((b) => b._id) },
		}).lean();
		// console.log(ratingDocs);

		// bookId -> {memberId: rating} mapping
		const ratingsByBook = new Map();
		for (const r of ratingDocs) {
			const key = String(r.bookId);
			if (!ratingsByBook.has(key)) ratingsByBook.set(key, {});
			ratingsByBook.get(key)[String(r.memberId)] = r.rating;
		}
		console.log(ratingsByBook);
		const ctx = { year, books, ratingsByBook };
		res.status(200).json({
			year,
			bookCount: books.length,
			stats: stats.map((calculate) => calculate(ctx)),
		});
	} catch (err) {
		next(err);
	}
};
