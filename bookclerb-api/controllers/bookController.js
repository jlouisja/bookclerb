// let books = [
//     {
//         month: 'january',
//         year: 2026,
//         member: 'Madison',
//         book_title: "My Husband's Wife",
//         book_author: "Alice Feeney",
//         book_cover_medium: "",
//         book_link: "",
//         avg_rating: 0,
//         avg_RT_rating: 0
//     },
//     {
//         month: "February",
//         year: 2026,
//         member: "Sarah",
//         book_title: "The Correspondent",
//         book_author: "",
//         book_cover_medium: "",
//         book_link: "",
//         avg_rating: 0,
//         avg_RT_rating: 0
//     },
// ];

// get all books
// route - GET /api/books
//const asyncHandler = require('express-async-handler');

const express = require('express');
const Book = require('../models/bookModel');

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
		const books = await Book.find(filter).sort({
			yearRead: 1,
			monthRead: 1,
			title: 1,
		});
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
		const book = await Book.findById(req.params.id);
		if (!book) return res.status(404).json({ error: 'Book not found' });
		res.json(book);
	} catch (err) {
		next(err);
	}
};
