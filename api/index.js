// Vercel serverless entry: every /api/* request is rewritten here (see vercel.json).
import app from '../server/src/app.js';
import { connectDB } from '../server/src/config/db.js';

export default async function handler(req, res) {
  try {
    await connectDB();
  } catch (err) {
    console.error('Database connection failed:', err.message);
    return res.status(500).json({ message: 'Cannot connect to the database.' });
  }
  return app(req, res);
}
