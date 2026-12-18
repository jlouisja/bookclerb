import mongoose from 'mongoose';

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

export default mongoose.model('Member', memberSchema);
