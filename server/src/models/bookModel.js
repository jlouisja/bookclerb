//const mongoose = require('mongoose');
import mongoose from 'mongoose';

// book schema

const bookSchema = new mongoose.Schema(
	{
		memberId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Member',
			required: true,
		},
		title: { type: String, required: true },
		genre: { type: String, required: true },
		description: { type: String },
		author: { type: String, required: true },
		isbn: { type: Number },
		authorGender: String,
		authorNationality: String,
		authorRace: String,
		authorPreference: { type: Boolean, default: false },
		publisher: { type: String },
		image_url: {
			type: String,
		},
		pages: {
			type: Number,
		},
		goodreadsRating: {
			type: Number,
			required: true,
			min: 1,
			max: 5,
		},
		clubRating: {
			type: Number,
			min: 1,
			max: 5,
		},
		monthRead: { type: Number, required: true, min: 1, max: 12 },
		yearRead: { type: Number, required: true, index: true },
		yearPublished: Number,
	},
	{ timestamps: true }
);
// module.exports = mongoose.model('Book', bookSchema);
export default mongoose.model('Book', bookSchema);
