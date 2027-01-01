import mongoose from 'mongoose';
import Book from './bookModel.js';

// ratings schema
const ratingsSchema = new mongoose.Schema(
	{
		bookId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: Book,
		},
		memberId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Member',
		},
		rating: { type: Number, required: true, min: 0, max: 5 },
	},
	{
		timestamps: true,
	}
);

// one rating per member per book, and fast lookups by either side
ratingsSchema.index({ bookId: 1, memberId: 1 }, { unique: true });
ratingsSchema.index({ memberId: 1 });

export default mongoose.model('Rating', ratingsSchema);
