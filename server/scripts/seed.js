import 'dotenv/config';
import mongoose from 'mongoose';
import Book from '../src/models/bookModel.js';
import Member from '../src/models/memberModel.js';
import Rating from '../src/models/ratingsModel.js';

const MONGODB_URI =
	process.env.MONGODB_URI || 'mongodb://localhost:27017/bookclerb';
const currentYear = new Date().getFullYear();

const sampleRatings = [
	{
		bookId: '6b2438d8f36791633f279bb6',
		memberId: '6b256e9dd3ec771c085f0f27',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb6',
		memberId: '6b256d99d3ec771c085f0f25',
		rating: 5,
	},
	{
		bookId: '6b2438d8f36791633f279bb6',
		memberId: '6b256e83d3ec771c085f0f26',
		rating: 5,
	},
	{
		bookId: '6b2438d8f36791633f279bb6',
		memberId: '6b256ec2d3ec771c085f0f28',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb6',
		memberId: '6b256ed8d3ec771c085f0f29',
		rating: 5,
	},
	{
		bookId: '6b2438d8f36791633f279bb7',
		memberId: '6b256d99d3ec771c085f0f25',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bb7',
		memberId: '6b256e9dd3ec771c085f0f27',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bb7',
		memberId: '6b256ec2d3ec771c085f0f28',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bb7',
		memberId: '6b256ed8d3ec771c085f0f29',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bb8',
		memberId: '6b256d99d3ec771c085f0f24',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb8',
		memberId: '6b256d99d3ec771c085f0f25',
		rating: 5,
	},
	{
		bookId: '6b2438d8f36791633f279bb8',
		memberId: '6b256e83d3ec771c085f0f26',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb8',
		memberId: '6b256ec2d3ec771c085f0f28',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb8',
		memberId: '6b256ed8d3ec771c085f0f29',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb9',
		memberId: '6b256d99d3ec771c085f0f24',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bb9',
		memberId: '6b256d99d3ec771c085f0f25',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb9',
		memberId: '6b256e9dd3ec771c085f0f27',
		rating: 4.5,
	},
	{
		bookId: '6b2438d8f36791633f279bb9',
		memberId: '6b256ec2d3ec771c085f0f28',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb9',
		memberId: '6b256ed8d3ec771c085f0f29',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bb9',
		memberId: '6b256eeed3ec771c085f0f2a',
		rating: 4,
	},

	{
		bookId: '6b2438d8f36791633f279bba',
		memberId: '6b256d99d3ec771c085f0f24',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bba',
		memberId: '6b256d99d3ec771c085f0f25',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bba',
		memberId: '6b256e9dd3ec771c085f0f27',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bba',
		memberId: '6b256ec2d3ec771c085f0f28',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bba',
		memberId: '6b256ed8d3ec771c085f0f29',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bba',
		memberId: '6b256eeed3ec771c085f0f2a',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bbb',
		memberId: '6b256d99d3ec771c085f0f24',
		rating: 3,
	},
	{
		bookId: '6b2438d8f36791633f279bbb',
		memberId: '6b256d99d3ec771c085f0f27',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bbb',
		memberId: '6b256ec2d3ec771c085f0f28',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bbb',
		memberId: '6b256ed8d3ec771c085f0f29',
		rating: 4,
	},

	{
		bookId: '6b2438d8f36791633f279bbc',
		memberId: '6b256d99d3ec771c085f0f24',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bbc',
		memberId: '6b256e9dd3ec771c085f0f27',
		rating: 5,
	},
	{
		bookId: '6b2438d8f36791633f279bbc',
		memberId: '6b256ec2d3ec771c085f0f28',
		rating: 4,
	},
	{
		bookId: '6b2438d8f36791633f279bbc',
		memberId: '6b256ed8d3ec771c085f0f29',
		rating: 5,
	},
];

async function seed() {
	await mongoose.connect(MONGODB_URI);

	const memberDocs = await Member.find({});
	for (const member of memberDocs) {
		console.log(`Member ID: ${member._id} - Name: ${member.name}`);
	}
	// const idByNumber = new Map(
	// 	Object.keys(members).map((num, i) => [Number(num), memberDocs[i]._id])
	// );

	// insert sample ratings into the database
	await Rating.insertMany(sampleRatings);
	const ratingDocs = await Rating.find({});

	console.log(
		`Seeded ${sampleRatings.length} ratings. There are ${memberDocs.length} members, ${ratingDocs.length} ratings.`
	);
	await mongoose.disconnect();
}

seed().catch((err) => {
	console.error(err);
	process.exit(1);
});
