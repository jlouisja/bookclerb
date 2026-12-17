import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import books from './routes/books.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());

// routes
app.use('/api/books', books);

// error handling middleware
app.listen(port, () => console.log(`Server is running on port ${port}`));
