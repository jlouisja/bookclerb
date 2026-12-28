import express from 'express';

import {
	getBooks,
	getBooksByYear,
	getBookById,
	getCurrentlyReading,
} from '../../controllers/bookController.js';

// const getBooks = require('../../controllers/bookController.js');
// const getBooksByYear = require('../../controllers/bookController.js');
// const getBookById = require('../../controllers/bookController.js');

const router = express.Router();

// get all books
router.get('/', getBooks);

// get book by year
router.get('/years', getBooksByYear);

// get books by id
router.get('/:id', getBookById);

// get currently reading books
router.get('/currently-reading', getCurrentlyReading);

export default router;
