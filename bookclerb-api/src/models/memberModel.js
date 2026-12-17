const mongoose = require('mongoose');

const memberSchema = mongoose.Schema({
	id: {
		type: Number,
		required: true,
	},
	name: {
		type: String,
		required: true,
	},
	goodreadsUrl: {
		type: String,
	},
});

module.exports = mongoose.model('Member', memberSchema);
