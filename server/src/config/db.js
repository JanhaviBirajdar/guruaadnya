import mongoose from 'mongoose';

let mongoConnected = false;
let connectPromise = null;

/**
 * Connects to MongoDB via Mongoose when available (cached for serverless reuse).
 * Falls back gracefully when MongoDB is unavailable or unconfigured on Vercel.
 */
export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    mongoConnected = true;
    return true;
  }

  const configuredUri = process.env.MONGODB_URI?.trim();
  const isServerless = Boolean(process.env.VERCEL);

  // On Vercel, skip attempting localhost MongoDB when MONGODB_URI is not set.
  if (isServerless && !configuredUri) {
    mongoConnected = false;
    return false;
  }

  if (connectPromise) {
    return connectPromise;
  }

  const uri = configuredUri || 'mongodb://127.0.0.1:27017/guru_aadnya';
  connectPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: isServerless ? 4000 : 2500,
    })
    .then(() => {
      mongoConnected = true;
      console.log('[db] Connected to MongoDB');
      return true;
    })
    .catch((err) => {
      mongoConnected = false;
      connectPromise = null;
      console.warn(
        `[db] MongoDB unavailable (${err.message}). Running with fallback store.`
      );
      return false;
    });

  return connectPromise;
}

export function isMongoReady() {
  return mongoConnected && mongoose.connection.readyState === 1;
}
