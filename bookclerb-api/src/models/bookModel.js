//const mongoose = require('mongoose');
const mongoose = require('mongoose');

// book schema

const bookSchema = mongoose.Schema({
	memberId: {
		type: Number,
		required: true,
	},
	book_title: {
		type: String,
		required: true,
	},
	genre: {
		type: String,
		required: true,
	},
	description: {
		type: String,
	},
	book_author: {
		type: String,
		required: true,
	},
	isbn: Number,
	authorGender: String,
	authorNationality: String,
	authorRace: String,
	authorPreference: { type: Boolean, default: false },
	publisher: {
		type: String,
	},
	pages: {
		type: String,
	},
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
});
module.exports = mongoose.model('Book', bookSchema);
