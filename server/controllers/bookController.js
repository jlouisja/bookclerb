// const Book = require('../src/models/bookModel');

import Book from '../src/models/bookModel.js';
import mongoose from 'mongoose';

const CURRENTLY_READING_URL =
	'https://api.piratereads.com/?128904851/currently-reading';

// get all books
export const getBooks = async (req, res, next) => {
	try {
		const filter = {};
		if (req.query.year !== undefined) {
			const year = Number(req.query.year);
			if (!Number.isInteger(year)) {
				return res.status(400).json({ error: 'year must be an integer' });
			}
			filter.yearRead = year;
		}
		const books = await Book.find(filter)
			.sort({
				yearRead: 1,
				monthRead: 1,
				title: 1,
			})
			.populate('memberId', 'name');
		res.json(books);
	} catch (err) {
		next(err);
	}
};

// get books by year
// route - GET /api/books/years
export const getBooksByYear = async (req, res, next) => {
	try {
		const years = await Book.distinct('yearRead');
		res.json(years.sort((a, b) => b - a));
	} catch (err) {
		next(err);
	}
};

// get book by id
// route - GET /api/books/:year/:month
export const getBookById = async (req, res, next) => {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(400).json({ error: 'Invalid book id' });
		}
		const book = await Book.findById(req.params.id).populate(
			'memberId',
			'name'
		);
		if (!book) return res.status(404).json({ error: 'Book not found' });
		res.json(book);
	} catch (err) {
		next(err);
	}
};

// get currently reading books from piratereads
export const getCurrentlyReading = async (req, res, next) => {
	try {
		const response = await fetch(CURRENTLY_READING_URL);
		if (!response.ok) {
			return res
				.status(500)
				.json({ error: 'Failed to fetch currently reading books' });
		}
		const result = await response.json();
		res.json(result.books);
		console.log(result.books);
	} catch (err) {
		next(err);
	}
};
