// backend/config/db.js

import dotenv from 'dotenv';
dotenv.config(); // ✅ Ensure env vars are loaded when this file runs

import mongoose from 'mongoose';

const connectDb = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('❌ MONGO_URI is not defined in environment variables.');
    }

    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected!');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error);
    process.exit(1);
  }
};

export default connectDb;
