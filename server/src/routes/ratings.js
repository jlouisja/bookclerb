import express from 'express';

import {
	getRatings,
	getRatingById,
	printRatings,
	getAverageRating,
} from '../../controllers/ratingsController.js';

const router = express.Router();

router.get('/', getRatings);
router.get('/:bookId', getRatingById);

export default router;
