import mongoose from 'mongoose';

// Reuse one connection between requests (important for serverless platforms like Vercel).
const cache = globalThis.__furnihomeMongo || (globalThis.__furnihomeMongo = { conn: null, promise: null });

export async function connectDB() {
  if (cache.conn) return cache.conn;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set. Add it to server/.env (local) or the Vercel environment variables.');
  mongoose.set('strictQuery', true);
  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { serverSelectionTimeoutMS: 10000, bufferCommands: false });
  }
  try {
    cache.conn = await cache.promise;
    console.log('MongoDB connected');
  } catch (err) {
    cache.promise = null;
    throw err;
  }
  return cache.conn;
}
