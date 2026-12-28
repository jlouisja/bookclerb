import mongoose from 'mongoose';
import Book from './bookModel.js';

// ratings schema
const ratingsSchema = new mongoose.Schema({
	bookId: {
		type: mongoose.Schema.Types.ObjectId,
		ref: Book,
	},
	ratings: { type: Object },
});

export default mongoose.model('Rating', ratingsSchema);
