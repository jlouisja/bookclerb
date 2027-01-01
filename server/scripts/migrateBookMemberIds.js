import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const MONGODB_URI =
	process.env.MONGODB_URI || 'mongodb://localhost:27017/bookclerb';
const DRY_RUN = process.argv.includes('--dry-run');
const FIELD_TO_REMOVE = 'chosenBy';

// old numeric memberId -> member name (from seed.js). EDIT to match your data.
const NUMBER_TO_NAME = {
	1: 'Jaz',
	2: 'Emily',
	3: 'Jaclyn',
	4: 'Maddie',
	5: 'Madison',
	6: 'Sammy',
	7: 'Sarah',
};

await mongoose.connect(MONGODB_URI);
const db = mongoose.connection.db;
const members = db.collection('members');
const books = db.collection('books');

// Resolve every name to exactly one member _id, or stop.
const numberToId = new Map();
for (const [num, name] of Object.entries(NUMBER_TO_NAME)) {
	const matches = await members
		.find({ name: new RegExp(`^${name}$`, 'i') })
		.toArray();
	if (matches.length !== 1) {
		console.error(
			`"${name}" (#${num}) matched ${matches.length} members; aborting.`
		);
		await mongoose.disconnect();
		process.exit(1);
	}
	numberToId.set(Number(num), matches[0]._id);
	console.log(`#${num} ${name} -> ${matches[0]._id}`);
}

// Only touch books whose memberId is still a number.
const toMigrate = await books.find({ memberId: { $type: 'number' } }).toArray();
console.log(`Books with numeric memberId: ${toMigrate.length}`);

const ops = [];
const unmapped = [];
for (const book of toMigrate) {
	const id = numberToId.get(book.memberId);
	if (!id) {
		unmapped.push({
			_id: book._id,
			title: book.title,
			memberId: book.memberId,
		});
		continue;
	}
	ops.push({
		updateOne: {
			filter: { _id: book._id },
			update: { $set: { memberId: id } },
		},
	});
}

console.log(`Updates ready: ${ops.length}`);
if (unmapped.length) console.warn('No mapping for:', unmapped);

if (DRY_RUN) {
	console.log('Dry run, nothing written.');
} else if (ops.length) {
	const result = await books.bulkWrite(ops);
	console.log(`Modified ${result.modifiedCount} books`);
}

await mongoose.disconnect();
