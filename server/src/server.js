import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import books from '../src/routes/books.js';
import members from '../src/routes/members.js';
import ratings from '../src/routes/ratings.js';
import wrapped from '../src/routes/wrapped.js';
import mongoose from 'mongoose';
import logger from '../middleware/logger.js';
import errorHandler from '../middleware/error.js';
import notFound from '../middleware/notFound.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URI =
	process.env.MONGODB_URI || 'mongodb://localhost:27017/bookclerb';

app.use(cors());
app.use(express.json());

app.use(logger);

// routes
app.use('/api/books', books);
app.use('/api/members', members);
app.use('/api/wrapped', wrapped);
app.use('/api/ratings', ratings);

// db connection
mongoose
	.connect(MONGODB_URI)
	.then(() => {
		app.listen(PORT, () => {
			console.log('MongoDB connection was successful');
			// add error hanlding middleware
			console.log(`API listening on http://localhost:${PORT}`);
		});
	})
	.catch((err) => {
		// use error handler
		app.use(notFound);
		app.use(errorHandler);
		process.exit(1);
	});
