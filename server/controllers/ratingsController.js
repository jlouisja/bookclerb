import Rating from '../src/models/ratingsModel.js';
import Book from '../src/models/bookModel.js';
import Member from '../src/models/memberModel.js';
import mongoose from 'mongoose';

// get ratings
export const getRatings = async (req, res, next) => {
	try {
		const ratings = await Rating.find({});
		// console.log(ratings[0].ratings);
		console.log('Fetched ratings successfully');
		res.status(200).json(ratings);
		await printRatings(ratings);
		await getAverageRating(ratings);
	} catch (error) {
		next(error);
		console.log(error);
	}
};

// get rating for a specific book
export const getRatingById = async (req, res, next) => {
	const { bookId } = req.params;
	try {
		const ratingId = await Rating.find({ bookId }).select('_id');
		const ratings = await Rating.find({ _id: { $in: ratingId } });
		res.status(200).json(ratings[0].ratings);
	} catch (error) {
		next(error);
		console.log(error);
	}
};
// print ratings for a specific book
export const printRatings = async (ratings) => {
	const bookTitle = await Book.findById(ratings[0].bookId).select('title');
	console.log('Ratings for :', bookTitle ? bookTitle.title : 'Unknown');
	for (const rating of ratings) {
		for (const [key, value] of Object.entries(rating.ratings)) {
			const member = await Member.findById(key).select('name');

			console.log(`${member ? member.name : 'Unknown'}: ${value}`);
		}
		const avg = await getAverageRating([rating]);
		console.log('Average rating:', avg[0]);

		console.log('---');
	}
};

export const getAverageRating = async (ratings) => {
	let total = 0;
	let count = 0;
	for (const rating of ratings) {
		for (const value of Object.values(rating.ratings)) {
			if (value > 0) {
				total += value;
				count++;
			}
		}
	}
	// console.log('Total:', total, 'Count:', count);
	const average = count > 0 ? total / count : 0;
	const act = [
		average.toFixed(2).toString(),
		count.toString(),
		total.toString(),
	];
	return act;
};
