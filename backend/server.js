import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';

// Environment variables ko load karne ke liye
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Yeh incoming JSON data ko parse karne ke liye zaroori hai
app.use('/api/auth', authRoutes);
app.use('/api/subjects', subjectRoutes);

// Basic Testing Route
app.get('/', (req, res) => {
    res.send('College LMS Backend Server is running successfully!');
});

// MongoDB Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('MongoDB database se connect ho gaya hai! 🎉');
        // Database connect hone ke baad hi server start hoga
        app.listen(PORT, () => {
            console.log(`Server port ${PORT} par chal raha hai... 🚀`);
        });
    })
    .catch((error) => {
        console.error('Database connection error:', error.message);
    });