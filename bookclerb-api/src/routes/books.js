import express from 'express';

import {
	getBooks,
	getBooksByYear,
	getBooksById,
} from '../controllers/bookController.js';

const router = express.Router();

// get all books
router.get('/', getBooks);

// get book by year
router.get('/years', getBooksByYear);

// get books by id
router.get('/:id', getBooksById);

export default router;
