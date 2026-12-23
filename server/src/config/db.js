import mongoose from 'mongoose';

let mongoConnected = false;

/**
 * Connects to MongoDB via Mongoose when available.
 * Falls back gracefully in local development if no MongoDB instance is running.
 */
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guru_aadnya';
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    mongoConnected = true;
    console.log(`[db] Connected to MongoDB: ${uri}`);
  } catch (err) {
    mongoConnected = false;
    console.warn(
      `[db] MongoDB unavailable (${err.message}). Running with local JSON persistence fallback.`
    );
  }
  return mongoConnected;
}

export function isMongoReady() {
  return mongoConnected && mongoose.connection.readyState === 1;
}
