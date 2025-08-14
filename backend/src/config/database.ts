/**
 * database.ts
 * Generated for: Professional Networking Hub
 * Generated at: 2025-08-14T18:53:03.324Z
 * Auto Project Maker - Enterprise Code Generator
 */

import mongoose from 'mongoose';

const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.DATABASE_URL!);
    console.log('📊 Connected to MongoDB');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
};

export default connectDatabase;
