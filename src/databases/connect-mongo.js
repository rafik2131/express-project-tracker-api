import mongoose from 'mongoose';

export async function connectMongo() {
  try {
    const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/project-tracker';
    await mongoose.connect(mongoUrl);
    console.log('MongoDB connected successfully');
    console.log(`Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error('\nMongoDB connection error:', error.message);
    process.exit(1);
  }
}

