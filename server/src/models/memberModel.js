import mongoose from 'mongoose';

// member schema
const memberSchema = mongoose.Schema({
	name: { type: String, required: true },
	goodreadsUrl: { type: String },
});

export default mongoose.model('Member', memberSchema);
